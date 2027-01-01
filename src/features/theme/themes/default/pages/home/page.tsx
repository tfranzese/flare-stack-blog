import { Link, useRouteContext } from "@tanstack/react-router";
import { Terminal } from "lucide-react";
import { useMemo } from "react";
import {
  resolveSocialHref,
  SOCIAL_PLATFORMS,
} from "@/features/config/utils/social-platforms";
import type { HomePageProps } from "@/features/theme/contract/pages";
import { PostItem } from "@/features/theme/themes/default/components/post-item";
import { m } from "@/paraglide/messages";

export function HomePage({ posts, pinnedPosts }: HomePageProps) {
  const { siteConfig } = useRouteContext({ from: "__root__" });

  const displayPosts = useMemo(() => {
    const pinned = (pinnedPosts ?? []).map((p) => ({ ...p, isPinned: true }));
    const regular = posts.map((p) => ({ ...p, isPinned: false }));
    const seen = new Set<number>();
    const merged = [];
    for (const p of [...pinned, ...regular]) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        merged.push(p);
      }
    }
    return merged;
  }, [posts, pinnedPosts]);

  return (
    <div className="flex flex-col w-full max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-20 space-y-16">
      {/* Intro Section */}
      <section className="space-y-8">
        <header className="space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">HACSEC / INTELLIGENCE</p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-sans font-semibold tracking-tight text-foreground leading-[0.95]">Proof above<br />promise.</h1>

          <div className="space-y-4 max-w-2xl text-base md:text-lg text-muted-foreground font-light leading-relaxed">
            <p>
              {siteConfig.description}
            </p>
          </div>
        </header>

        <div className="flex items-center gap-6 text-muted-foreground">
          {siteConfig.social
            .filter((link) => link.url)
            .map((link, i) => {
              const preset =
                link.platform !== "custom"
                  ? SOCIAL_PLATFORMS[link.platform]
                  : null;
              const Icon = preset?.icon;
              const label = preset?.label ?? link.label ?? "";
              const href = resolveSocialHref(link.platform, link.url);

              return (
                <a
                  key={`${link.platform}-${i}`}
                  href={href}
                  target={link.platform === "email" ? undefined : "_blank"}
                  rel={link.platform === "email" ? undefined : "noreferrer"}
                  className="hover:text-foreground transition-colors"
                  aria-label={label}
                >
                  {Icon ? (
                    <Icon size={20} strokeWidth={1.5} />
                  ) : (
                    <img src={link.icon} alt={label} className="w-5 h-5" />
                  )}
                </a>
              );
            })}
        </div>
      </section>

      {/* Selected Posts */}
      <section className="space-y-6 border-t border-border pt-8">
        <h2 className="text-xl font-serif font-medium text-foreground tracking-tight flex items-center gap-2">
          {m.home_latest_posts()}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
          {displayPosts.length === 0 && <p role="status" className="text-muted-foreground py-8">{m.posts_no_posts()}</p>}
          {displayPosts.map((post) => (
            <PostItem
              key={post.id}
              post={post}
              pinned={post.isPinned}
            />
          ))}
        </div>

        <div className="pt-8">
          <Link
            to="/posts"
            className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <Terminal size={14} />
            {m.home_view_all_posts()}
          </Link>
        </div>
      </section>
    </div>
  );
}
