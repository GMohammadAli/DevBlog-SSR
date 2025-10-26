"use client";

import { Provider } from "react-redux";
import { useEffect, useState } from "react";
import { makeStore, AppStore } from "@/lib/store";
import { fetchBlogs } from "@/lib/slices/blogsSlice";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [store] = useState<AppStore>(() => makeStore());
  const dispatch = store.dispatch;

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  return <Provider store={store}>{children}</Provider>;
}
