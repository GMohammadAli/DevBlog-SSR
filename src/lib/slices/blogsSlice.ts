import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";

export interface Blog {
  id: string;
  title: string;
  content: string;
  author?: string;
  date?: string;
}

interface BlogState {
  blogs: Blog[];
  loading: boolean;
  error: string | null;
}

// --- LocalStorage Helpers ---
const loadBlogsFromLocalStorage = (): Blog[] => {
  if (typeof window === "undefined") return []; // SSR safe
  try {
    const stored = localStorage.getItem("blogs");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to load blogs from localStorage:", error);
    return [];
  }
};

const saveBlogsToLocalStorage = (blogs: Blog[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  } catch (error) {
    console.error("Failed to save blogs to localStorage:", error);
  }
};

// --- Async Thunk ---
export const fetchBlogs = createAsyncThunk("blogs/fetchBlogs", async () => {
  // Step 1: Try loading from localStorage
  const localBlogs = loadBlogsFromLocalStorage();
  if (localBlogs.length > 0) {
    return localBlogs;
  }

  // Step 2: If empty, fetch from API
  const res = await fetch("/api/blogs");
  if (!res.ok) throw new Error("Failed to fetch blogs");

  const blogs = (await res.json()) as Blog[];

  // Step 3: Save fetched blogs locally
  saveBlogsToLocalStorage(blogs);
  return blogs;
});

const initialState: BlogState = {
  blogs: [],
  loading: false,
  error: null,
};

const blogSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    addBlog: (state, action: PayloadAction<Blog>) => {
      state.blogs.push(action.payload);
      saveBlogsToLocalStorage(state.blogs);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export const { addBlog } = blogSlice.actions;
export default blogSlice.reducer;
