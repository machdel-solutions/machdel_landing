<!DOCTYPE html>

<html class="scroll-smooth" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Machdel∇ — The Curated Manuscript</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&amp;family=Manrope:wght@200..800&amp;family=Jomolhari&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "surface-dim": "#e4e3d7",
              "outline": "#818178",
              "inverse-on-surface": "#9e9d98",
              "on-tertiary-fixed": "#4a4948",
              "error-dim": "#4e0309",
              "on-error": "#ffffff",
              "tertiary-fixed-dim": "#e8e5e2",
              "outline-variant": "#babab0",
              "on-tertiary-fixed-variant": "#676664",
              "secondary-dim": "#595856",
              "on-secondary-fixed": "#403f3d",
              "on-primary-fixed": "#403f3f",
              "on-primary-container": "#525151",
              "on-secondary-fixed-variant": "#5d5b59",
              "tertiary-fixed": "#f6f3f0",
              "primary-dim": "#535252",
              "surface-container-lowest": "#ffffff",
              "error-container": "#fe8983",
              "inverse-primary": "#ffffff",
              "primary-container": "#e5e2e1",
              "on-error-container": "#752121",
              "on-tertiary-container": "#5d5b5a",
              "surface-container": "#f6f4ec",
              "background": "#fffcf7",
              "tertiary-dim": "#595856",
              "surface": "#fffcf7",
              "primary-fixed": "#e5e2e1",
              "on-surface-variant": "#65655c",
              "primary": "#5f5e5e",
              "secondary-container": "#e5e2df",
              "secondary": "#656462",
              "on-tertiary": "#ffffff",
              "secondary-fixed": "#e5e2df",
              "on-secondary-container": "#53514f",
              "inverse-surface": "#0e0e0c",
              "surface-tint": "#5f5e5e",
              "surface-bright": "#fffcf7",
              "surface-variant": "#eae8de",
              "on-background": "#383831",
              "tertiary": "#656462",
              "secondary-fixed-dim": "#d7d4d1",
              "surface-container-high": "#f0eee5",
              "on-primary": "#faf7f6",
              "error": "#a64542",
              "tertiary-container": "#f6f3f0",
              "on-secondary": "#ffffff",
              "surface-container-highest": "#eae8de",
              "on-surface": "#383831",
              "surface-container-low": "#fcf9f3",
              "primary-fixed-dim": "#d6d4d3",
              "on-primary-fixed-variant": "#5c5b5b"
            },
            fontFamily: {
              "headline": ["Newsreader", "serif"],
              "body": ["Manrope", "sans-serif"],
              "label": ["Manrope", "sans-serif"],
              "brand": ["Jomolhari", "serif"]
            },
            borderRadius: {"DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "0.75rem"},
          },
        },
      }
    </script>
<style>.page-grain-overlay {
    position: fixed;
    inset: 0;
    z-index: 100;
    pointer-events: none;
    background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuBwqVYzq6geb1srJYaLI1pRJfF4OnbjqPI_Y3yZE6p8I-Z9nd_p9Rwrwn1MNrzb7LExEcCXuQZjNHSkphq6zw0zHBY9fH_8SwKK7C7V_KgR1jnFU7EKitw03u185sV6AtKLq2DTjOn-645SiT9uxh217CV9NTnzfqb2oln3pCawSr2bT3aQGnDHtsxynEHLhkpXN54OYl8xKn3EnT4q29C9qbf8LGnxGOAJ4vNDBN3pwOfkJbLynDF3KXtPo36u6QtFHXWGA9wG73Xv);
    /* High texture canvas/paper feel */
    opacity: 0.15;
    mix-blend-mode: multiply
    }
.jomolhari {
    font-family: "Jomolhari", serif
    }
.material-symbols-outlined {
    font-variation-settings: "FILL" 0, "wght" 200, "GRAD" 0, "opsz" 24;
    font-size: 1.25rem
    }
.textured-image {
    position: relative
    }
.textured-image::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuCeKmFRaS4RAy2V9FwUXbCGVcY1DVPuyZENYbv_-H6PXcyZbp5tkIs3he34Z7DKj5PUCm42Zl37UajbavD6azaK-eQegVzvb82x6pykyLEv3lRO2CNMd-xkBMn9vDFuV1ktr2LfLlD1w1FgferNU5Ht8bMK5u4msEctpl-IoiEq-pUQl7ckkklhOfsyozhCIy6I_bYdDS2RA40iMWrk1sJTIx016mZuQiggL33M2ruRSCwyO6tDmzhlbUUa0WZP0ZiHtxSWQlYinQXI);
    opacity: 0.1;
    pointer-events: none;
    mix-blend-mode: overlay
    }</style>
</head>
<body class="bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container relative min-h-screen">
<div class="page-grain-overlay"></div>
<!-- TopAppBar -->
<header class="fixed top-0 left-0 w-full z-[60] flex justify-between items-center px-8 md:px-16 py-8 bg-[#fffcf7]/70 backdrop-blur-md">
<div class="flex items-center gap-12">
<a class="text-3xl font-brand tracking-tighter text-[#383831]" href="#">Machdel∇</a>
<nav class="hidden md:flex items-center gap-8">
<a class="text-[#383831] font-medium border-b border-[#383831]/20 font-serif italic text-2xl tracking-tight transition-colors duration-300" href="#">Philosophy</a>
<a class="text-[#383831]/60 font-light font-serif italic text-2xl tracking-tight hover:text-[#383831] transition-colors duration-300" href="#">Founders</a>
<a class="text-[#383831]/60 font-light font-serif italic text-2xl tracking-tight hover:text-[#383831] transition-colors duration-300" href="#">Works</a>
<a class="text-[#383831]/60 font-light font-serif italic text-2xl tracking-tight hover:text-[#383831] transition-colors duration-300" href="#">Contact</a>
</nav>
</div>
<div class="flex items-center">
<button class="px-6 py-2 bg-primary text-on-primary text-sm tracking-widest uppercase hover:opacity-80 transition-all">Inquiry</button>
</div>
</header>
<main class="relative">
<!-- Hero Section -->
<section class="relative min-h-screen flex flex-col items-center justify-center px-8 overflow-hidden bg-surface">
<!-- New Background Image focusing on fingers -->
<div class="absolute inset-0 z-0 flex items-center justify-center opacity-30 grayscale mix-blend-multiply">
<img alt="The Creation of Adam - Detail of Fingers" class="w-full h-full object-cover object-center" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-MvbviBOgkmDxvsfUip0VwShcUXLI-9ytASBABN8B12PdqvCCm_6uYvOMrkFP3eRcwYOvA4-UY7ugf-yIC3j7DwWPJkmML2m32mlDKWEwDAJyuihR60Br6e_sTu-GYE6C33RmuGpJmIX8D5plVvPKkaeOvohkGXICx5pk0vceCmvGzA8Vl39eNeRAplnSfJkmTmBl1GMNa6ScHXc9QEyKEJSIhDWNTeHNgcv_WyDW6OERl_n_Zfp6PPmEdsxI0MKuOPdQrxwOJsB7"/>
</div>
<div class="relative z-10 text-center space-y-8">
<h1 class="text-8xl md:text-[14rem] font-brand leading-none tracking-tighter text-on-surface drop-shadow-sm">Machdel∇</h1>
<p class="font-headline italic text-2xl md:text-3xl text-on-surface max-w-2xl mx-auto leading-relaxed">
                    Sculpting the *ethereal* into permanence. A dialogue between silence and structure.
                </p>
</div>
<div class="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-outline z-10">
<span class="label-md uppercase tracking-[0.2em] text-[10px]">Scroll to explore</span>
<span class="material-symbols-outlined animate-bounce">expand_more</span>
</div>
</section>
<!-- Editorial Quote -->
<section class="py-32 md:py-48 px-8 border-y border-outline-variant/10">
<div class="max-w-4xl mx-auto text-center">
<blockquote class="font-headline italic text-4xl md:text-6xl text-on-surface leading-tight">
                    "True luxury is not found in the *abundance* of objects, but in the intentionality of the space between them."
                </blockquote>
<div class="mt-12 h-px w-24 bg-outline-variant/30 mx-auto"></div>
</div>
</section>
<!-- Founders Section (From SCREEN_7) -->
<section class="py-32 px-8 md:px-16 lg:px-24">
<div class="grid grid-cols-12 gap-y-16">
<div class="col-span-12 md:col-span-4 flex flex-col justify-start">
<h2 class="font-headline text-5xl italic mb-6">Founders</h2>
<p class="font-body text-lg text-on-surface-variant leading-relaxed max-w-xs">
                        A collective of visionaries dedicated to the preservation of tactile craftsmanship in a digital age.
                    </p>
</div>
<div class="col-span-12 md:col-span-8">
<div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
<!-- Founder 1 -->
<div class="space-y-6">
<div class="aspect-[4/5] overflow-hidden bg-surface-container-high textured-image">
<img alt="Elias Thorne" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCarFNmIB-fP2tEmLwkS4mGa3X2q202mgStYg5QyOEdhQjyqLvn8jBZUzPoT3ZHc3F2QIe0XlSuADYuAThWgH2LvVn7Qwef60yRyUzLm3mlCNjop4x-2UJewY4e9MoQ9n2PcW3Yb-3FY6vhpwMZrlCDSfcDk3qMPrpdmVr5GdTwYvwAsZRw-Pmtnp1TsgSy7FyDLVng4GtwNL41faa6wBsaTkuHzgOkXFpL3WQrcBg0aVwtCz-DnkddlEWfqp8R6vhC_3eliDko9xXt"/>
</div>
<div>
<h3 class="font-headline text-2xl font-semibold italic">Elias Thorne</h3>
<p class="label-md uppercase tracking-widest text-outline mt-1">Creative Director</p>
</div>
</div>
<!-- Founder 2 -->
<div class="space-y-6 md:mt-24">
<div class="aspect-[4/5] overflow-hidden bg-surface-container-high textured-image">
<img alt="Sarah Chen" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQq_DmsVS30s5uLYXqBR_8aHheLLLDZnXuxTylLff5ZBp3xC1jyMnRdvmNGnWZ9HWsX5-vb0BI2_v8nh8xtBTLomVpwVMzk_Ko5ClraRt9cbL_Oxi-84_aFi5lIBveJ4T3Ol38Ap5VUxf-qFlmT07gFv69yCMjnGqPf1gCZZ9nplKUgiZg1VQXjLGNCM76C-6FO0p3DXtMQmIzflP847EMV7T1zkHZemsxDYbJOqgg7M_7HROWEXtrkQ5PTToCA6fVg82qXIdoIQno"/>
</div>
<div>
<h3 class="font-headline text-2xl font-semibold italic">Sarah Chen</h3>
<p class="label-md uppercase tracking-widest text-outline mt-1">Lead Architect</p>
</div>
</div>
<!-- Founder 3 -->
<div class="space-y-6">
<div class="aspect-[4/5] overflow-hidden bg-surface-container-high textured-image">
<img alt="Marcus Vane" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWd-mNIJ4ZCDly2f0HVzBENLaMlmCdj6P3ijUkeJcs7Yg6aA802GIX_ONi3kYgZV9Fl_MJr_A51O3FPxm2pjnzdKC1DgZ4Lb0ATDDwwmHo8HmUdFKrQoRVu3z-tu4ujkvjeiKFGK4baJzd16kFe5NheLInilrHj_Dt9UyRWaLfYSULWcAIyBzjqz9o9x4yZ3TN4v3UcWgghuCUyNvZpMCy2pHiGu6gXyH_2LA8xZ0rpBpUH00P_LN80Vqvgd8zd59uhBcXaFhyc8np"/>
</div>
<div>
<h3 class="font-headline text-2xl font-semibold italic">Marcus Vane</h3>
<p class="label-md uppercase tracking-widest text-outline mt-1">Material Science</p>
</div>
</div>
<!-- Founder 4 -->
<div class="space-y-6 md:mt-24">
<div class="aspect-[4/5] overflow-hidden bg-surface-container-high textured-image">
<img alt="Elena Rossi" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3wrIB15g4paYD2IWvKA0scRP_1WpPbnYTJYrXzVusLAbC3nwdhJ-TK2ocS7NzjTdTFOqUjYgo9b7ABJTR868vyLQU2vbFI_t3VnI9e2Kcoyl8HINekURQ8jgSzN94kKskS0B3X7ya-JLfmqSgTKzYt984ki-gjGGuOxILHZxEd9Zp3d2JL4xqr7GZfUEeJaFoSBPXJGmLLhNDQdOqsvIjd_hNXBNIngdEdCd-3z1SB3BZf057xkftL90qif0cgJk3AOLQG2ZP52Kl"/>
</div>
<div>
<h3 class="font-headline text-2xl font-semibold italic">Elena Rossi</h3>
<p class="label-md uppercase tracking-widest text-outline mt-1">Curatorial Lead</p>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- Product Showcase: The Monolith Series (From SCREEN_7) -->
<section class="py-32">
<div class="px-8 md:px-16 lg:px-24 mb-16">
<span class="label-md uppercase tracking-[0.3em] text-outline block mb-4">New Collection</span>
<h2 class="text-6xl md:text-8xl font-brand tracking-tighter">The Monolith Series</h2>
</div>
<div class="grid grid-cols-12 gap-8 px-8 md:px-16 lg:px-24">
<div class="col-span-12 md:col-span-7 aspect-video overflow-hidden group cursor-pointer textured-image">
<img alt="Monolith I" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe1ADY_caxpdNWJGOFtwpHzL6hZEvY47EjE96FhaoNyV1-wEDtp-tEmhv0z7e_7Dbu2Ibh-XqA4N2zP131Mr06T6jvwiKWs8MhWtkwvPvG4_AvvYwJaJW9V7UFswF48w_fpsez8ZbEMSQ563Qeei3_vGDLmy1yMSMbDdt79Yxis88suYXEkpHQtC48kdtB4P0nhsCI53zPCL6ZgbNAE8mHRI0bgWytDsO6tj0_4gPYVmM_aqyXnWakRSOxzcLvf01FhXTBBOeUhgvM"/>
</div>
<div class="col-span-12 md:col-span-5 flex flex-col justify-center space-y-8 bg-surface p-12 border border-outline-variant/5">
<h3 class="font-headline text-4xl italic">Monolith I</h3>
<p class="font-body text-on-surface-variant leading-relaxed">
                        A singular block of hand-chiseled basalt, housing a core of diffuse warmth. Designed to anchor a room while remaining almost invisible to the peripheral eye.
                    </p>
<button class="w-fit border-b border-on-surface pb-1 text-sm tracking-widest uppercase font-semibold hover:opacity-60 transition-all">Discover Details</button>
</div>
<div class="col-span-12 md:col-span-4 flex flex-col justify-center space-y-8 bg-surface p-12 order-2 md:order-1 border border-outline-variant/5">
<h3 class="font-headline text-4xl italic">Monolith II</h3>
<p class="font-body text-on-surface-variant leading-relaxed">
                        A balance of void and mass. The secondary iteration explores the relationship between recycled aluminum and natural obsidian.
                    </p>
<button class="w-fit border-b border-on-surface pb-1 text-sm tracking-widest uppercase font-semibold hover:opacity-60 transition-all">Inquire</button>
</div>
<div class="col-span-12 md:col-span-8 aspect-[16/9] overflow-hidden group cursor-pointer order-1 md:order-2 textured-image">
<img alt="Monolith II" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA40og1QVgNoAOXHUCqq3YFnvsJQQnXI4vNmShmCUmwnLubBsrOGCbqSro3wFGfX9k97xPa3n1gVpt0qMz424dElmjA9SEeM6FYcpr2h1_F-CFHiabqOEswy2IfUeEUh9mNEe60W4FLwCw3kJTC5Qa8TQaWEt2QDNCGifc9hC6-ECHdj2-SeGtVAC-4kFirV-gHknFiXx7krd3jsT7ZkwHOYjTWBtDY3oCnybsSixsPmZ01bnx418Vr8b1Y6CtVvq4OcCupVfpCwxiV"/>
</div>
</div>
</section>
<!-- Newsletter / Contact -->
<section class="py-48 px-8">
<div class="max-w-xl mx-auto space-y-12">
<div class="text-center space-y-4">
<h2 class="font-headline text-4xl italic">The Archive</h2>
<p class="font-body text-on-surface-variant">Join our monthly correspondence for reflections on design and upcoming releases.</p>
</div>
<form class="relative group">
<input class="w-full bg-transparent border-0 border-b border-outline-variant/30 py-4 px-0 focus:ring-0 focus:border-primary transition-all placeholder:text-outline/50 font-body text-lg" placeholder="Your Email Address" type="email"/>
<button class="absolute right-0 bottom-4 text-primary font-semibold tracking-widest uppercase text-xs hover:tracking-[0.2em] transition-all" type="submit">Submit</button>
</form>
</div>
</section>
</main>
<!-- Footer -->
<footer class="flex flex-col items-center gap-8 w-full px-16 pb-12 pt-24 border-t border-outline-variant/10">
<div class="text-xl font-serif text-[#383831]">Machdel∇</div>
<div class="flex gap-12">
<a class="font-sans uppercase tracking-[0.2em] text-[10px] text-[#383831]/40 hover:text-[#383831] underline-offset-4 hover:underline transition-all duration-500" href="#">Privacy</a>
<a class="font-sans uppercase tracking-[0.2em] text-[10px] text-[#383831]/40 hover:text-[#383831] underline-offset-4 hover:underline transition-all duration-500" href="#">Terms</a>
<a class="font-sans uppercase tracking-[0.2em] text-[10px] text-[#383831]/40 hover:text-[#383831] underline-offset-4 hover:underline transition-all duration-500" href="#">Archive</a>
</div>
<div class="font-sans uppercase tracking-[0.2em] text-[10px] text-[#5f5e5e]">
            © 2024 Machdel∇. All rights reserved.
        </div>
</footer>
</body></html>
