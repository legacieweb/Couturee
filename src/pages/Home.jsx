import React, { useLayoutEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products as localProducts } from '../data/products'
import { ArrowUpRight, Globe, Award, Sparkles } from 'lucide-react'
import { displayProductName, productUrl } from '../utils/productUrl'
import { useProductLoading } from '../components/SitePreloader'

const getPriceRange = (variants) => {
  const allPrices = variants.flatMap(v => v.prices || [])
  if (allPrices.length === 0) return 'Price on request'
  const min = Math.min(...allPrices)
  const max = Math.max(...allPrices)
  return min === max ? `$${min.toLocaleString()}` : `$${min.toLocaleString()} - $${max.toLocaleString()}`
}

const Home = () => {
  const { markReady } = useProductLoading()
  useLayoutEffect(() => { markReady() }, [markReady])
  const products = localProducts
  const featuredProducts = useMemo(() => {
    const shuffled = [...localProducts]
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1))
      const currentProduct = shuffled[index]
      shuffled[index] = shuffled[randomIndex]
      shuffled[randomIndex] = currentProduct
    }
    return shuffled.slice(0, 8)
  }, [])

  return (
    <div className="bg-white">
      <section className="relative isolate flex min-h-[min(760px,100svh)] items-end overflow-hidden bg-[#302a23] text-white lg:hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-cols-[3fr_2fr] grid-rows-2 gap-0.5">
          <img src={localProducts.find((product) => product.id === 9)?.images?.[0]} alt="" fetchPriority="high" className="row-span-2 h-full min-h-0 w-full object-cover object-center" />
          <img src={localProducts.find((product) => product.id === 1)?.images?.[0]} alt="" className="h-full min-h-0 w-full object-cover object-center" />
          <img src={localProducts.find((product) => product.id === 2)?.images?.[0]} alt="" className="h-full min-h-0 w-full object-cover object-center" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/15 to-black/85" />
        <div className="w-full px-6 pb-10 pt-28 sm:px-10 sm:pb-14">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-white/80">The Shabil visual edit</p>
          <h1 className="elegant-font text-[clamp(3.5rem,13vw,6rem)] font-black uppercase leading-[0.85] tracking-[-0.065em]">
            Dress <span className="font-normal italic normal-case text-[#e8cb86]">outside</span><br />the lines.
          </h1>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/85 sm:text-base">A playful edit of pieces made to mix, match, and move differently.</p>
          <Link to="/products" className="mt-6 inline-flex min-h-[44px] items-center gap-5 bg-white px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#171816] transition-colors hover:bg-[#e8cb86]">
            Enter the edit <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="relative hidden overflow-hidden bg-[#efe9dc] text-[#171816] lg:block lg:min-h-[100svh]">
        <div className="absolute inset-x-0 top-0 h-px bg-[#171816]/10" />
        <div className="absolute -left-24 top-[18%] h-72 w-72 rounded-full border border-[#a88745]/25" />
        <div className="absolute -left-10 top-[23%] h-72 w-72 rounded-full border border-[#a88745]/15" />

        <div className="relative z-10 mx-auto grid max-w-[1800px] items-center gap-7 px-5 pb-14 pt-24 sm:gap-10 sm:px-10 sm:pt-32 md:px-12 lg:min-h-[100svh] lg:grid-cols-[0.82fr_1.18fr] lg:px-20 lg:pb-24 lg:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <div className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] sm:mb-8 sm:gap-4 text-[#776b4d]">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[#776b4d]/40">01</span>
              The Shabil visual edit
            </div>

            <h1 className="max-w-[9ch] text-[clamp(3.3rem,14vw,5.5rem)] lg:text-[clamp(4.2rem,9vw,9.4rem)] font-black uppercase leading-[0.76] tracking-[-0.07em]">
              Dress
              <span className="block font-normal italic normal-case tracking-[-0.055em] text-[#a88745]">outside</span>
              the lines.
            </h1>

            <div className="mt-5 flex max-w-xl items-start gap-3 border-t border-[#171816]/20 pt-4 sm:mt-9 sm:gap-5 sm:pt-7">
              <span className="mt-1 h-12 w-px shrink-0 bg-[#a88745]" />
              <div>
                <p className="max-w-md text-sm leading-7 text-[#555650] sm:text-base">
                  A playful edit of pieces made to mix, match, and move differently.
                </p>
                <Link to="/products" className="group mt-4 inline-flex items-center gap-5 bg-[#171816] px-5 py-3 sm:mt-6 sm:px-7 sm:py-5 text-[10px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#a88745]">
                  Enter the edit
                  <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto h-[clamp(260px,78vw,460px)] w-full max-w-[780px] sm:h-[560px] lg:h-[720px]"
          >
            <div className="absolute left-[8%] top-[4%] h-[78%] w-[62%] overflow-hidden bg-[#d8cfbd] shadow-[0_30px_80px_rgba(23,24,22,0.14)]">
              <img
                src={localProducts.find((product) => product.id === 9)?.images?.[0]}
                className="h-full w-full object-cover object-center"
                alt="Featured Shabil dress"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 text-[9px] font-bold uppercase tracking-[0.25em] text-white/75">01 · The statement</p>
            </div>

            <a
              href={productUrl(localProducts.find((product) => product.id === 1))}
              className="group absolute right-0 top-[2%] h-[46%] w-[40%] overflow-hidden border-[10px] border-[#efe9dc] bg-white shadow-[0_22px_60px_rgba(23,24,22,0.16)]"
            >
              <img src={localProducts.find((product) => product.id === 1)?.images?.[0]} alt="Featured Shabil top" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-12 text-[8px] font-bold uppercase tracking-[0.22em] text-white">Playful layer</div>
            </a>

            <a
              href={productUrl(localProducts.find((product) => product.id === 2))}
              className="group absolute bottom-[2%] right-[7%] h-[42%] w-[45%] overflow-hidden border-[10px] border-[#efe9dc] bg-white shadow-[0_22px_60px_rgba(23,24,22,0.16)]"
            >
              <img src={localProducts.find((product) => product.id === 2)?.images?.[0]} alt="Featured Shabil t-shirt" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-12 text-[8px] font-bold uppercase tracking-[0.22em] text-white">Everyday icon</div>
            </a>

            <div className="absolute right-[2%] top-[49%] grid h-14 w-14 place-items-center rounded-full sm:h-24 sm:w-24 bg-[#a88745] text-center text-[8px] font-bold uppercase leading-4 tracking-[0.18em] text-white sm:h-24 sm:w-24">
              Mix<br />& match
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between border-t border-[#171816]/15 pt-3 text-[8px] sm:bottom-6 sm:pt-4 font-bold uppercase tracking-[0.22em] text-[#776b4d] sm:left-10 sm:right-10 md:left-12 md:right-12 lg:left-20 lg:right-20">
          <span>Style is a form of play</span>
          <span>Shabil · 2026</span>
        </div>
      </section>

      {/* Featured Products - Price Range Display */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h3 className="text-accent text-[10px] font-bold uppercase tracking-[0.5em] mb-4">Featured</h3>
            <h2 className="text-4xl md:text-6xl font-black elegant-font tracking-tighter uppercase">Curated Pieces</h2>
          </div>
          <p className="text-gray-400 max-w-sm text-sm uppercase tracking-widest">Handpicked selections with transparent pricing</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="group"
            >
              <a href={productUrl(product)} className="block">
                <div className="aspect-[3/4] bg-gray-50 overflow-hidden mb-4">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 title={product.name} className="text-sm font-black elegant-font uppercase group-hover:text-accent transition-colors leading-tight">{displayProductName(product.name)}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary mt-2">{getPriceRange(product.variants)}</p>
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Signature Collections */}
      <section className="py-32 bg-[#f9f9f9]">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.5em] text-accent mb-4">The Collection</h3>
              <h2 className="text-5xl md:text-7xl font-black elegant-font tracking-tighter uppercase">Signature <br className="hidden md:block"/> Pieces</h2>
            </div>
<p className="text-gray-400 max-w-sm text-sm uppercase tracking-widest leading-relaxed">
               Explore the edit, choose your pieces, and order online for delivery.
</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { name: 'Male', img: 'https://images.unsplash.com/photo-1646562390284-8553ced285db?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', path: '/products?gender=male', label: '02' },
              { name: 'Female', img: 'https://images.unsplash.com/photo-1550639524-a6f58345a2ca?w=600&auto=format&fit=crop&q=60', path: '/products?gender=female', label: '03' },
            ].map((cat, idx) => (
              <motion.div 
                key={cat.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                 className="group relative h-[400px] md:h-[700px] overflow-hidden"
               >
                 <Link to={cat.path} className="block w-full h-full cursor-pointer">
                   <img src={cat.img} alt={cat.name} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out" />
                   
                   {/* Subtle Gradient */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
                   
                   {/* Overlay Content */}
                   <div className="absolute inset-0 p-4 md:p-8 flex flex-col justify-between items-center text-center">
                     <span className="text-white/40 text-[8px] md:text-[10px] font-black elegant-font group-hover:text-accent transition-colors duration-500">{cat.label}</span>
                     
                     <div className="space-y-2 md:space-y-4">
                       <h4 className="text-xl md:text-3xl font-black elegant-font text-white uppercase tracking-tighter group-hover:scale-110 transition-transform duration-700">{cat.name}</h4>
                       <div className="w-0 h-[1px] bg-accent mx-auto group-hover:w-12 transition-all duration-700" />
                       <p className="text-[6px] md:text-[8px] font-bold text-accent uppercase tracking-[0.5em] translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">Enter Archives</p>
                      <p className="text-[7px] md:text-[9px] font-bold text-white/80 uppercase tracking-widest translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                        {products.filter(p => p.gender && p.gender.toLowerCase() === cat.name.toLowerCase()).length > 0
                            ? getPriceRange(products.filter(p => p.gender && p.gender.toLowerCase() === cat.name.toLowerCase()).flatMap(p => p.variants))
                            : 'Explore Collection'}
                      </p>
                     </div>
                   </div>
                 </Link>
               </motion.div>
             ))}
           </div>

          <div className="mt-20 flex justify-center">
            <Link to="/products" className="group relative px-16 py-6 overflow-hidden border border-primary/10 backdrop-blur-sm bg-primary text-white">
              <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.4em] group-hover:text-accent transition-colors duration-500">Shop the collection</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </section>

      {products.some((product) => product.category?.toLowerCase() === 'sets') && (
        <section className="mx-auto max-w-[1800px] px-6 py-14 md:px-12 md:py-24">
          <div className="mb-7 flex items-end justify-between gap-4 md:mb-12">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#776b4d]">The collection</p>
              <h2 className="elegant-font text-4xl font-black tracking-tighter md:text-6xl">Sets</h2>
            </div>
            <Link to="/products?category=sets" className="border-b border-[#776b4d] pb-1 text-xs font-semibold text-[#776b4d]">View all sets</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
            {products.filter((product) => product.category?.toLowerCase() === 'sets').map((product) => (
              <a key={product.id} href={productUrl(product)} className="group block">
                <div className="aspect-[3/4] overflow-hidden bg-[#f4f0e7]">
                  <img src={product.images[0]} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 title={product.name} className="elegant-font mt-3 text-base font-bold leading-tight md:text-xl">{displayProductName(product.name)}</h3>
                <p className="mt-2 text-xs font-semibold text-[#676258]">{getPriceRange(product.variants)}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Horizontal Marquee Section */}
      <div className="py-14 md:py-20 border-y border-gray-100 overflow-hidden relative" aria-label="A better way to shop. Discover your next favourite. Delivered to your door.">
        <div className="marquee-track flex w-max whitespace-nowrap text-[12vw] md:text-[8vw] font-light elegant-font opacity-20 uppercase select-none" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              <span className="px-10">A better way to shop</span>
              <span className="px-10">Your next favourite starts here</span>
              <span className="px-10">Style, delivered to you</span>
              <span className="px-10">Find your look, your way</span>
            </div>
          ))}
        </div>
      </div>

      <section className="relative min-h-[760px] overflow-hidden bg-[#171612] text-white">
        <motion.img
          initial={{ scale: 1.08, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          src={localProducts[2]?.images?.[0]}
          alt="Shabil editorial style"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto flex min-h-[760px] max-w-[1800px] flex-col justify-between px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-20 lg:py-24"
        >
          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.32em] text-[#dfc994]">
            <span className="h-px w-12 bg-[#dfc994]" />
            The Philosophy
          </div>

          <blockquote className="my-16 max-w-[1100px]">
            <span className="block font-serif text-7xl leading-none text-[#dfc994]/70 sm:text-9xl" aria-hidden="true">“</span>
            <p className="mt-[-2rem] text-[clamp(3.5rem,8vw,8.5rem)] font-black uppercase leading-[0.84] tracking-[-0.06em] sm:mt-[-3rem]">
              Fashion fades,
              <span className="block font-normal italic normal-case text-[#dfc994]">only style remains.</span>
            </p>
          </blockquote>

          <footer className="flex flex-col gap-4 border-t border-white/25 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-white/65">A Shabil point of view</p>
            <p className="max-w-sm text-xs leading-6 text-white/55">Style is the quiet confidence to choose what feels unmistakably yours.</p>
          </footer>
        </motion.div>
      </section>

      <section className="bg-[#f4f0e7] text-[#171612]">
        <div className="grid min-h-[760px] lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[440px] overflow-hidden lg:min-h-full"
          >
            <img
              src={localProducts[1]?.images?.[0]}
              alt="Shabil collection"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
            <p className="absolute bottom-6 left-6 text-[9px] font-bold uppercase tracking-[0.28em] text-white/70 md:bottom-10 md:left-10">
              The Shabil perspective · 2026
            </p>
          </motion.div>

          <div className="flex flex-col justify-between px-6 py-16 sm:px-10 md:px-14 lg:px-16 lg:py-20 xl:px-24">
            <div>
              <p className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#776b4d]">
                <span className="h-px w-10 bg-[#776b4d]" />
                Style, on your terms
              </p>
              <h2 className="mt-8 max-w-[9ch] text-5xl font-black uppercase leading-[0.9] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                Wear what
                <span className="block font-normal italic normal-case text-[#a88745]">feels like you.</span>
              </h2>
              <p className="mt-8 max-w-md text-sm leading-7 text-[#555650] md:text-base">
                Clothes should do more than complete an outfit. Find expressive pieces that feel natural, effortless, and unmistakably yours.
              </p>
            </div>

            <Link
              to="/products"
              className="group mt-12 inline-flex w-fit items-center gap-8 border-b border-[#776b4d] pb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#776b4d] transition-colors hover:text-[#171612]"
            >
              Discover the collection
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>

        <div className="border-t border-[#171612]/10 px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-20">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#776b4d]">Why Shabil</p>
              <h3 className="mt-3 text-3xl font-black uppercase tracking-tight sm:text-4xl">A better way to shop</h3>
            </div>
            <p className="max-w-sm text-xs leading-6 text-[#555650]">Thoughtful details, clear information, and support at every step.</p>
          </div>

          <div className="grid border-y border-[#171612]/10 md:grid-cols-3">
            {[
              {
                number: '01',
                icon: Globe,
                title: 'Delivery to you',
                text: 'Browse and order online, with delivery options shown for your destination at checkout.'
              },
              {
                number: '02',
                icon: Award,
                title: 'Shop with confidence',
                text: 'Find the details, available sizes, and delivery information you need before you order.'
              },
              {
                number: '03',
                icon: Sparkles,
                title: 'Personal service',
                text: 'A considered online edit, with support available whenever you need help choosing or ordering.'
              }
            ].map(({ number, icon: Icon, title, text }) => (
              <div key={number} className="group border-b border-[#171612]/10 px-0 py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.24em] text-[#776b4d]">{number}</span>
                  <div className="grid h-12 w-12 place-items-center border border-[#171612]/15 text-[#776b4d] transition-colors group-hover:bg-[#776b4d] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                </div>
                <h4 className="mt-12 text-base font-bold uppercase tracking-[0.12em]">{title}</h4>
                <p className="mt-4 max-w-sm text-xs leading-6 text-[#555650]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
