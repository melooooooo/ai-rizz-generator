import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Menu, Target, Sparkles, MessageCircle, Star, Camera } from "lucide-react"
import Link from "next/link"

export default function PickUpLinesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900">FunTool</span>
          <span className="text-xl font-bold text-pink-600">AI❤️</span>
        </Link>
        <Button variant="ghost" size="sm">
          <Menu className="h-5 w-5" />
        </Button>
      </nav>

      {/* Main Content */}
      <div className="gradient-bg py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              <span className="text-pink-600">Dirty Pick Up Lines</span> AI Generator
            </h1>
            <p className="text-lg text-gray-600">
              Free Dirty Pick Up Lines AI Generator, come and experience it!
            </p>
          </div>

          {/* Generator Interface */}
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-6 mb-6 min-h-[300px] flex items-center justify-center">
                  <p className="text-gray-500 text-center">
                    Your generated pick up lines will appear here...
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <Button variant="outline" className="flex-1 py-6">
                    Get Normal Line
                  </Button>
                  <Button className="flex-1 py-6 bg-black hover:bg-gray-800">
                    Get Dirty Line
                  </Button>
                </div>

                <p className="text-center text-sm text-gray-500 underline">
                  Chat Credit: 10
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Other Tools */}
          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold text-gray-700 mb-6">Else AI Dating Tool</h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <Link href="/pick-up-lines">
                <Button variant="outline" className="w-full py-4">
                  <Target className="mr-2 h-4 w-4" />
                  pick up lines
                </Button>
              </Link>
              <Link href="/rizz-lines">
                <Button variant="outline" className="w-full py-4">
                  <Sparkles className="mr-2 h-4 w-4" />
                  rizz lines
                </Button>
              </Link>
              <Link href="/chat">
                <Button variant="outline" className="w-full py-4">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Rizz GPT
                </Button>
              </Link>
              <Link href="/tinder-bios">
                <Button variant="outline" className="w-full py-4">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  tinder bios
                </Button>
              </Link>
              <Link href="/dating-profile">
                <Button variant="outline" className="w-full py-4">
                  <Camera className="mr-2 h-4 w-4" />
                  Dating Profile
                </Button>
              </Link>
              <Link href="/rizz-face">
                <Button variant="outline" className="w-full py-4">
                  <Star className="mr-2 h-4 w-4" />
                  RIZZ Face
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* What is Section */}
      <section className="pink-gradient-bg py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src="https://ext.same-assets.com/1659231609/3931365720.png"
                alt="Pick up lines illustration"
                className="w-full max-w-md mx-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                💌 What is Dirty Pick Up Lines AI Generator?
              </h2>
              <p className="text-lg mb-6 opacity-90">
                The Dirty Pick Up Lines AI Generator is an innovative tool within RIZZ AI's dating assistance platform. It uses artificial intelligence to create flirtatious and mildly risqué conversation starters. This free tool helps users break the ice with potential romantic interests by generating witty, customized, and slightly daring pick-up lines instantly.
              </p>
              <Button className="bg-black hover:bg-gray-800 text-white">
                Try It
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Unleash Your Charm with Dirty Pick Up Lines AI Generator
          </h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              Are you tired of awkward silences and missed opportunities in the dating world? Look no further! Our Dirty Pick Up Lines AI Generator is here to spice up your love life and boost your confidence. Whether you're a seasoned player or a shy newcomer, our tool will equip you with the perfect icebreakers for any situation.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Why Choose Our Dirty Pick Up Lines AI Generator?</h3>
            <p className="text-gray-700 mb-4">
              In today's fast-paced dating scene, making a memorable first impression is crucial. Our AI-powered generator creates unique, witty, and slightly risqué pick-up lines tailored to your specific needs. Here's why you should give it a try:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Instant creativity boost</li>
              <li>Customized to your personality and situation</li>
              <li>Constantly updated with fresh, trendy content</li>
              <li>Helps overcome approach anxiety</li>
              <li>Adds humor and excitement to your interactions</li>
            </ul>

            <h3 className="text-2xl font-bold mt-8 mb-4">Perfect Scenarios for Using Dirty Pick Up Lines</h3>
            <p className="text-gray-700 mb-4">
              Our Dirty Pick Up Lines AI Generator is versatile and can be your secret weapon in various dating scenarios:
            </p>
            <ol className="list-decimal pl-6 text-gray-700 mb-6">
              <li>Breaking the ice on dating apps</li>
              <li>Approaching someone at a bar or club</li>
              <li>Spicing up conversations with your long-term partner</li>
              <li>Adding humor to social gatherings</li>
              <li>Practicing your flirting skills in a safe environment</li>
            </ol>

            <h3 className="text-2xl font-bold mt-8 mb-4">Real-World Success with Our Dirty Pick Up Lines</h3>
            <p className="text-gray-700 mb-4">
              Don't just take our word for it! Here are some real examples of dirty pick up lines that have worked wonders for our users:
            </p>
            <ol className="list-decimal pl-6 text-gray-700 mb-6">
              <li>"Are you a parking ticket? Because you've got 'FINE' written all over you."</li>
              <li>"Is your name Google? Because you've got everything I've been searching for."</li>
              <li>"Do you believe in love at first sight, or should I walk by again?"</li>
              <li>"Are you a magician? Because when I look at you, everyone else disappears."</li>
              <li>"Is your name Wi-Fi? Because I'm really feeling a connection."</li>
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Frequently QA About <span className="text-pink-600">Dirty Pick Up Lines AI Generator</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Q: Is it safe to use the Dirty Pick Up Lines AI Generator in real-life situations?</h3>
              <p className="text-gray-700">
                A: While our Dirty Pick Up Lines AI Generator is designed to be fun and flirtatious, it's important to use discretion when applying these lines in real-life situations. Always be respectful of others' boundaries and comfort levels.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: How often is the Dirty Pick Up Lines AI Generator updated with new content?</h3>
              <p className="text-gray-700">
                A: We regularly update our Dirty Pick Up Lines AI Generator to ensure fresh, relevant, and trendy content. Our AI model is continuously learning from user interactions and feedback.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: Can I customize the Dirty Pick Up Lines for specific situations or preferences?</h3>
              <p className="text-gray-700">
                A: Absolutely! Our Dirty Pick Up Lines AI Generator offers customization options to tailor the output to your specific needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pink-gradient-bg py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Welcome to contact FunTool AI
          </h2>
          <p className="text-lg mb-8 opacity-90">
            If you need more quota or have any questions or suggestions about RIZZ GPT, please contact us by email.
          </p>
          <Button className="bg-black hover:bg-gray-800 text-white px-8 py-3">
            CONTACT
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-4">FunTool AI❤️</h4>
              <p className="text-gray-600 text-sm">
                FunTool AI is an AI dating tool & RIZZ GPT specifically designed to help users date better, providing easy and interesting conversation suggestions.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-600 hover:text-pink-600">screenshot</a></li>
                <li><a href="#" className="text-gray-600 hover:text-pink-600">text manually</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-600 hover:text-pink-600">terms</a></li>
                <li><a href="#" className="text-gray-600 hover:text-pink-600">privacy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-pink-600">blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact Information</h4>
              <p className="text-sm">
                <a href="mailto:support@rizzai.ai" className="text-pink-600 hover:underline">
                  support@rizzai.ai
                </a>
              </p>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center">
            <p className="text-gray-600 text-sm">© 2024 RIZZAI.AI. All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
