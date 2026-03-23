import { Bot, CalendarClock, Share2, Mail, LayoutTemplate, Zap } from "lucide-react";

export function Features() {
  const features = [
    {
      name: "AI Video Generation",
      description: "Convert basic text prompts into high-quality short videos in seconds. Optimized for high engagement and retention.",
      icon: Bot,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      name: "Smart Auto-Scheduler",
      description: "Plan your content pipeline months in advance. Our AI analyzes the best times to post for maximum reach.",
      icon: CalendarClock,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10"
    },
    {
      name: "Multi-Platform Ready",
      description: "Instantly resize and format videos for YouTube Shorts, Instagram Reels, and TikTok without manual editing.",
      icon: Share2,
      color: "text-pink-500",
      bgColor: "bg-pink-500/10"
    },
    {
      name: "Email Embeds",
      description: "Generate GIF thumbnails and playable video links specifically optimized for high-converting email campaigns.",
      icon: Mail,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10"
    },
    {
      name: "Engaging Templates",
      description: "Choose from hundreds of viral templates tailored for your niche to kickstart your creative process.",
      icon: LayoutTemplate,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10"
    },
    {
      name: "Lightning Fast Rendering",
      description: "No more waiting hours for rendering. Run high-speed generations backed by enterprise GPU clusters.",
      icon: Zap,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10"
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-secondary/30 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Content Machine</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to go viral
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Stop spending hours recording and editing. VidMaxx handles the heavy lifting from idea generation to publishing.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col items-start bg-background p-8 border border-border rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className={`rounded-lg ${feature.bgColor} p-3 mb-6 ring-1 ring-border/50`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} aria-hidden="true" />
                </div>
                <dt className="text-xl font-semibold leading-7 text-foreground">
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
