import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, Calendar, ArrowLeft, ArrowRight, Siren, Phone } from 'lucide-react';
import { FaFacebookF, FaXTwitter, FaLinkedin } from 'react-icons/fa6';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { getTipBySlug, getAllTipSlugs, tips, slugify } from '@/data/faqs';
import { siteConfig, company } from '@/data/company';

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllTipSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tip = getTipBySlug(slug);

  if (!tip) {
    return { title: 'Article Not Found' };
  }

  const pageTitle = `${tip.title} | BlueFlow Plumbing`;
  const pageDescription = tip.excerpt;
  const imageUrl = tip.image;
  const canonicalUrl = `/blog/${slug}`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      siteName: company.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: tip.title,
        },
      ],
      type: 'article',
      publishedTime: tip.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [imageUrl],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const tip = getTipBySlug(slug);

  if (!tip) {
    notFound();
  }

  const shareUrl = `${siteConfig.url}/blog/${slug}`;
  const shareTitle = tip.title;

  const fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`;
  const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  // Find other articles to display as related
  const relatedTips = tips.filter((t) => t.id !== tip.id).slice(0, 2);

  // Author Bios
  const authorBios: Record<string, string> = {
    'Mike Johnson': 'Mike Johnson is a Master Plumber and the founder of BlueFlow Plumbing. With over 15 years of experience in both residential and commercial plumbing, he is dedicated to delivering transparent service, professional-grade craftsmanship, and expert plumbing solutions across the Dallas-Fort Worth metro area.',
    'Sarah Connor': 'Sarah Connor is a Senior Service Technician with over 8 years of hands-on plumbing experience. She specializes in pipe maintenance, emergency winterization, and water conservation technologies, helping DFW families keep their plumbing systems safe and efficient.',
  };

  const authorBio = authorBios[tip.author.name] || 'Expert plumbing technician at BlueFlow Plumbing.';

  // JSON-LD Structured Data
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: tip.title,
    description: tip.excerpt,
    image: tip.image,
    datePublished: tip.date,
    author: {
      '@type': 'Person',
      name: tip.author.name,
      jobTitle: tip.author.role,
    },
    publisher: {
      '@type': 'Organization',
      name: company.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': shareUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Hero Header */}
      <section className="relative pt-40 pb-24 sm:pt-48 sm:pb-32 lg:pt-56 lg:pb-40 overflow-hidden" aria-label="Blog Article Header">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url("${tip.image}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-hero-overlay" />

        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm">
              <li>
                <Link href="/" className="text-white/70 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-white/40">/</li>
              <li>
                <Link href="/#blog" className="text-white/70 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li className="text-white/40">/</li>
              <li className="text-white font-medium truncate max-w-[200px] sm:max-w-xs">{tip.title}</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <Badge variant="glass" size="md" className="mb-6">
              {tip.category}
            </Badge>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {tip.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 flex-shrink-0">
                  <Image
                    src={tip.author.avatar}
                    alt={tip.author.name}
                    width={32}
                    height={32}
                    className="object-cover w-full h-full"
                  />
                </div>
                <span className="font-semibold text-white">{tip.author.name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-white/60" />
                <span>{tip.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-white/60" />
                <span>{tip.readTime}</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content & Sidebar */}
      <section className="py-16 sm:py-24 bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Content Column */}
            <main className="lg:col-span-8">
              {/* Featured Image */}
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-lg mb-10 bg-white">
                <Image
                  src={tip.image}
                  alt={tip.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
              </div>

              {/* Dynamic Content Rendering */}
              <div className="prose max-w-none">
                {tip.content.map((section, idx) => (
                  <div key={idx} className="mb-8">
                    {section.heading && (
                      <h2 className="text-2xl sm:text-3xl font-bold text-dark mt-10 mb-4 font-heading border-b pb-2 border-light-gray">
                        {section.heading}
                      </h2>
                    )}

                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-dark-light text-base leading-relaxed mb-5 font-sans">
                        {p}
                      </p>
                    ))}

                    {section.listTitle && (
                      <h3 className="text-lg font-bold text-dark mt-6 mb-3 font-heading">
                        {section.listTitle}
                      </h3>
                    )}

                    {section.list && section.list.length > 0 && (
                      <ul className="space-y-3 mb-6 pl-1 list-none">
                        {section.list.map((item, itemIdx) => {
                          const isMistake = section.listTitle?.toLowerCase().includes('mistake');
                          const bulletBg = isMistake ? 'bg-accent' : 'bg-primary';

                          return (
                            <li key={itemIdx} className="flex items-start gap-3 text-dark-light text-base font-sans">
                              <span className={`w-2 h-2 rounded-full ${bulletBg} mt-2.5 flex-shrink-0`} />
                              <span>{item}</span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Author Info Box */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row gap-6 items-start mt-12 border border-light-gray/40 shadow-sm">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-primary bg-light-gray">
                  <Image
                    src={tip.author.avatar}
                    alt={tip.author.name}
                    width={64}
                    height={64}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dark mb-1 font-heading">{tip.author.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{tip.author.role}</p>
                  <p className="text-sm text-dark-light leading-relaxed font-sans">{authorBio}</p>
                </div>
              </div>

              {/* Back to Blogs */}
              <div className="mt-12 flex justify-start">
                <Button
                  href="/#blog"
                  variant="outline"
                  icon={<ArrowLeft className="w-4.5 h-4.5" />}
                >
                  Back to Blogs
                </Button>
              </div>
            </main>

            {/* Right Sidebar Column */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Share widget */}
              <div className="bg-white border border-light-gray/40 p-6 rounded-2xl shadow-sm">
                <h3 className="text-base font-bold text-dark mb-4 font-heading">Share This Article</h3>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={fbShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-50 text-dark-light hover:bg-[#1877F2]/10 hover:text-[#1877F2] border border-light-gray/40 hover:border-[#1877F2]/20 transition-all cursor-pointer"
                    aria-label="Share on Facebook"
                  >
                    <FaFacebookF className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href={twitterShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-50 text-dark-light hover:bg-black/10 hover:text-black border border-light-gray/40 hover:border-black/20 transition-all cursor-pointer"
                    aria-label="Share on X"
                  >
                    <FaXTwitter className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href={linkedinShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-50 text-dark-light hover:bg-[#0A66C2]/10 hover:text-[#0A66C2] border border-light-gray/40 hover:border-[#0A66C2]/20 transition-all cursor-pointer"
                    aria-label="Share on LinkedIn"
                  >
                    <FaLinkedin className="w-4.5 h-4.5" />
                  </a>
                </div>
              </div>

              {/* Quick Contact CTA */}
              <div className="bg-gradient-cta p-6 rounded-2xl text-white shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-16 -mt-16" />
                <div className="relative z-10">
                  <Badge variant="glass" className="!text-orange-400 !border-orange-400/30 bg-orange-400/10 mb-4">
                    <Siren className="w-3.5 h-3.5 mr-1 text-orange-400 animate-pulse" />
                    24/7 Service Available
                  </Badge>
                  <h3 className="text-xl font-bold text-white mb-3 font-heading">Need Emergency Plumbing?</h3>
                  <p className="text-sm text-white/80 leading-relaxed mb-6 font-sans">
                    Our local experts arrive within 30-60 minutes. Get your plumbing repairs done fast by Dallas\'s top-rated team.
                  </p>
                  <div className="flex flex-col gap-3">
                    <Button
                      variant="accent"
                      size="md"
                      href={`tel:${company.phone.replace(/\D/g, '')}`}
                      icon={<Phone className="w-4 h-4" />}
                      className="w-full text-center"
                    >
                      Call Now: {company.phone}
                    </Button>
                    <Link
                      href="/contact"
                      className="text-xs font-semibold text-white/80 hover:text-white text-center transition-colors py-2"
                    >
                      Or Book Online
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles Section */}
          {relatedTips.length > 0 && (
            <div className="mt-20 pt-12 border-t border-light-gray/60">
              <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-10 font-heading">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
                {relatedTips.map((relatedTip) => (
                  <article
                    key={relatedTip.id}
                    className="group bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 border border-light-gray/20"
                  >
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <Link href={`/blog/${slugify(relatedTip.title)}`} className="relative block w-full h-full">
                        <Image
                          src={relatedTip.image}
                          alt={relatedTip.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 400px"
                        />
                      </Link>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-medium-gray mb-3 font-sans">
                        <span>{relatedTip.date}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {relatedTip.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-dark mb-3 group-hover:text-primary transition-colors leading-snug font-heading">
                        <Link href={`/blog/${slugify(relatedTip.title)}`}>
                          {relatedTip.title}
                        </Link>
                      </h3>
                      <p className="text-medium-gray text-sm leading-relaxed mb-4 font-sans line-clamp-2">
                        {relatedTip.excerpt}
                      </p>
                      <Link
                        href={`/blog/${slugify(relatedTip.title)}`}
                        className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:gap-2.5 transition-all font-sans"
                      >
                        Read More <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
