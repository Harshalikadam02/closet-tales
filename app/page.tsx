import Link from "next/link";
import { Heart, Sparkles, Wand2, Shirt, ShoppingBag, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero sparkles hearts overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/hero-img.png"  // <- use "/hero-ing.png" if you didn’t rename
            alt="Dreamy fashion closet"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold text-dark-text mb-6 drop-shadow-sm">
            Closet Tales
          </h1>
          <p className="font-heading text-2xl md:text-3xl text-dark-text/80 mb-4">
            – by Harshali
          </p>
          <p className="font-body text-xl md:text-2xl text-dark-text/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            Your mood-based virtual fashion assistant that matches your vibe with perfect Gen-Z outfits.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/chat" className="btn-primary inline-flex items-center gap-3 text-lg">
              <Sparkles className="w-6 h-6" />
              Let’s Style You
            </Link>
            <Link href="/wardrobe" className="btn-secondary inline-flex items-center gap-3 text-lg">
              <Shirt className="w-6 h-6" />
              Set up Your Virtual Wardrobe
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-center text-dark-text mb-16">
            How It Works ✨
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-card rounded-2xl p-8 shadow-card card-hover">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-bold text-dark-text mb-4 text-center">
                Share Your Mood
              </h3>
              <p className="font-body text-dark-text/70 text-center leading-relaxed">
                Tell our Gen-Z chatbot how you're feeling today, and we'll match your vibe with perfect outfits.
              </p>
            </div>

            <div className="bg-gradient-card rounded-2xl p-8 shadow-card card-hover">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Wand2 className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-bold text-dark-text mb-4 text-center">
                AI Magic
              </h3>
              <p className="font-body text-dark-text/70 text-center leading-relaxed">
                Our algorithm analyzes trends, weather, and your preferences to suggest looks.
              </p>
            </div>

            <div className="bg-gradient-card rounded-2xl p-8 shadow-card card-hover">
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Zap className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="font-heading text-xl font-bold text-dark-text mb-4 text-center">
                Virtual Try-on Wardrobe
              </h3>
              <p className="font-body text-dark-text/70 text-center leading-relaxed">
                Turn heads with outfit matching in a dreamy wardrobe game.
              </p>
            </div>

            <div className="bg-gradient-card rounded-2xl p-8 shadow-card card-hover">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <ShoppingBag className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-bold text-dark-text mb-4 text-center">
                Shop Online
              </h3>
              <p className="font-body text-dark-text/70 text-center leading-relaxed">
                Missing something? Buy trending pieces online.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
