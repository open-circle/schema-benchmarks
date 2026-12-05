import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { allBlogs } from "content-collections";
import * as v from "valibot";

export const getBlogsFn = createServerFn().handler(() =>
  allBlogs.toSorted(
    (a, b) => b.published.getTime() - a.published.getTime() || a.slug.localeCompare(b.slug),
  ),
);

export const getBlogs = () =>
  queryOptions({
    queryKey: ["blog"],
    queryFn: ({ signal }) =>
      getBlogsFn({
        signal,
      }),
  });

export const getBlogFn = createServerFn()
  .validator(v.object({ slug: v.string() }))
  .handler(({ data: { slug } }) => {
    const blog = allBlogs.find((blog) => blog.slug === slug);
    if (!blog) throw notFound();
    return blog;
  });

export const getBlog = (slug: string) =>
  queryOptions({
    queryKey: ["blog", slug],
    queryFn: ({ signal }) =>
      getBlogFn({
        data: { slug },
        signal,
      }),
  });

export const getAvatarUrl = (author: string) => `https://github.com/${author}.png`;
