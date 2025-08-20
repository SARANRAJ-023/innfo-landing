import Image from "next/image"
import Link from "next/link"
import { CalendarIcon, User2Icon, ArrowRightIcon, ClockIcon, EyeIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"

export default function Home() {
    interface BlogPost {
        blog_id: string;
        blog_image: string;
        blog_title: string;
        blog_category: string;
        blog_date: string;
        reading_time: string;
        views: number;
        slug: string;
    }

    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBlogPosts = async () => {
            try {
                setLoading(true);
                const response = await fetch("https://qualifit.top/Website/App/api.php?gofor=blog");

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }

                const data = await response.json();
                // Only take the first three posts
                setBlogPosts(data.slice(0, 3));
            } catch (err) {
                console.error("Error fetching blog posts:", err);
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogPosts();
    }, []);

    // Format date to display in a readable format (e.g., "14 Aug 2024")
    const formatDate = (dateString: string | number | Date) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <main className="container mx-auto px-4 py-8 mt-14 max-w-6xl">
            <div className="text-center mb-8 sm:mb-16">
                <span className="text-primary text-lg font-semibold uppercase tracking-wide">BLOG</span>
                <div className="relative">
                    <h2 className="text-2xl sm:text-4xl font-bold mt-2">Explore Insights to Advance Your Career</h2>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] sm:w-[380px] h-2 sm:h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-300 blur-md" />
                </div>
            </div>

            {loading && (
                <div className="text-center py-10">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
                    <p className="mt-4 text-gray-600">Loading blog posts...</p>
                </div>
            )}

            {error && (
                <div className="text-center py-10">
                    <p className="text-red-500">Error loading blog posts: {error}</p>
                    <p className="mt-2">Please try again later.</p>
                </div>
            )}

            {!loading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogPosts.map((post) => (
                        <div
                            key={post.blog_id}
                            className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white"
                        >
                            <Link
                                href={`https://www.qualifitai.com/blog/${post.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block"
                            >
                                <div className="relative h-48 w-full">
                                    <Image
                                        src={post.blog_image || "/placeholder.svg"}
                                        alt={post.blog_title}
                                        className="object-cover"
                                        fill
                                        unoptimized={post.blog_image?.startsWith('http')}
                                    />
                                    <div className="absolute top-4 left-4">
                                        <Badge className="border border-purple-500 bg-white font-thin text-purple-500 px-3 py-1 text-sm hover:bg-white rounded-full transition">
                                            {post.blog_category}
                                        </Badge>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-3 flex-wrap">
                                        <div className="flex items-center gap-1">
                                            <User2Icon size={14} />
                                            <span>Admin</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <CalendarIcon size={14} />
                                            <span>{formatDate(post.blog_date)}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <ClockIcon size={14} />
                                            <span>{post.reading_time} min read</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <EyeIcon size={14} />
                                            <span>{post.views}</span>
                                        </div>
                                    </div>
                                    <h2 className="text-lg font-semibold text-slate-800 hover:text-primary mb-4">
                                        {post.blog_title}
                                    </h2>
                                    <div className="flex items-center text-purple-500">
                                        <ArrowRightIcon size={18} />
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            {!loading && !error && blogPosts.length === 0 && (
                <div className="text-center py-10">
                    <p className="text-gray-600">No blog posts found.</p>
                </div>
            )}
        </main>
    )
}