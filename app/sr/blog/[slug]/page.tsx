import BlogArticle, { blogArticleMetadata } from "@/components/BlogArticle";
import { journal } from "@/data/journal";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return journal.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) { return blogArticleMetadata((await params).slug, "sr"); }
export default async function Post({ params }: Props) { return <BlogArticle slug={(await params).slug} language="sr" />; }
