import { getBlogPost } from "@/lib/blog";
import {
  renderShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from "@/lib/shareImage";

export const alt = shareImageAlt;
export const size = shareImageSize;
export const contentType = shareImageContentType;

type BlogPostOgProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostOpenGraphImage({
  params,
}: BlogPostOgProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return renderShareImage();
  }
  return renderShareImage({ eyebrow: "Blog", headline: post.title });
}