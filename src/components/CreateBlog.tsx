"use client";
import { FormEvent, useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import { addBlog, Blog } from "@/lib/slices/blogsSlice";
import { useAppDispatch } from "@/lib/hooks";
import { v4 as uuidv4 } from "uuid";

const CreateBlog = () => {
  const initialState = {
    id: `${uuidv4()}`,
    title: "",
    author: "",
    content: "",
    date: new Date().toDateString(),
  };

  const [blog, setBlog] = useState<Blog>(initialState);

  const dispatch = useAppDispatch();

  const handleChange = (
    e: FormEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement;
    setBlog((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Blog submitted:", blog);
    dispatch(addBlog(blog));
    window.location.href = "/";
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <TextField
        label="Title"
        name="title"
        variant="outlined"
        color="secondary"
        value={blog.title}
        onChange={handleChange}
        fullWidth
        required
        sx={{ m: 1 }}
      />
      <TextField
        label="Author"
        name="author"
        variant="outlined"
        color="secondary"
        value={blog.author}
        onChange={handleChange}
        fullWidth
        required
        sx={{ m: 1 }}
      />
      <TextField
        label="Content"
        name="content"
        variant="outlined"
        color="secondary"
        value={blog.content}
        onChange={handleChange}
        fullWidth
        required
        multiline
        rows={6}
        sx={{ m: 1 }}
      />
      <Button
        type="submit"
        className="btn-primary"
        variant="contained"
        fullWidth
        disableElevation
        sx={{ m: 1, backgroundColor: "#0ea5a3" }}
      >
        Add Blog
      </Button>
    </Box>
  );
};

export default CreateBlog;
