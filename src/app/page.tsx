import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Menu, Camera, Edit3, Target, MessageCircle, Sparkles, Star } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-4 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900">FunTool</span>
          <span className="text-xl font-bold text-pink-600">AI❤️</span>
        </div>
        <Button variant="ghost" size="sm">
          <Menu className="h-5 w-5" />
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="gradient-bg py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                RIZZ AI Assistant:<br />
                Free <span className="text-pink-600">RIZZ GPT</span> and
                Fun <span className="text-pink-600">AI Dating Assistant</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                RIZZ GPT makes every encounter both easy and meaningful.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Button className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-lg">
                  <Camera className="mr-2 h-5 w-5" />
                  Reply with Screenshot
                </Button>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-6 text-lg">
                  <Edit3 className="mr-2 h-5 w-5" />
                  Reply with Manual Input
                </Button>
              </div>

              {/* Feature Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <Link href="/pick-up-lines">
                  <Button variant="outline" className="py-6 w-full">
                    <Target className="mr-2 h-4 w-4" />
                    pick up lines
                  </Button>
                </Link>
                <Link href="/rizz-lines">
                  <Button variant="outline" className="py-6 w-full">
                    <Sparkles className="mr-2 h-4 w-4" />
                    rizz lines
                  </Button>
                </Link>
                <Link href="/tinder-bios">
                  <Button variant="outline" className="py-6 w-full">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    tinder bios
                  </Button>
                </Link>
                <Link href="/rizz-face">
                  <Button variant="outline" className="py-6 w-full">
                    <Star className="mr-2 h-4 w-4" />
                    RIZZ Face
                  </Button>
                </Link>
              </div>
            </div>

            <div className="flex justify-center">
              <img
                src="https://ext.same-assets.com/1659231609/980229010.png"
                alt="Love illustration"
                className="max-w-md w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Platform Logos */}
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 mb-8">Popular on the following dating platforms</p>
          <div className="flex justify-center items-center gap-8 flex-wrap opacity-60">
            <img src="https://ext.same-assets.com/1659231609/1721334543.png" alt="Tinder" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/1688933092.png" alt="OkCupid" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/427715846.png" alt="Bumble" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/2748253615.png" alt="Momo" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/3505317654.png" alt="Hinge" className="h-8" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            How <span className="text-pink-600">RIZZ AI Assistant</span> & <span className="text-pink-600">RIZZ GPT</span> helps you date on Tinder
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <img src="https://ext.same-assets.com/1659231609/3487463533.png" alt="Dating Openers" className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold mb-4">Dating Openers</h3>
              <p className="text-gray-600">Use RIZZ AI to start your business easily and increase your friend's reply rate</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <img src="https://ext.same-assets.com/1659231609/776461123.png" alt="Message Replies" className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold mb-4">Message Replies</h3>
              <p className="text-gray-600">RIZZ AI quickly helps you reply based on the chat history, which is fun and not boring</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <img src="https://ext.same-assets.com/1659231609/3146849319.png" alt="Natural IRL Intros" className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold mb-4">Natural IRL Intros</h3>
              <p className="text-gray-600">How to introduce yourself naturally? Don't worry, RIZZ GPT understands human well</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Why we need an <span className="text-pink-600">RZZ AI dating assistant</span>?
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://ext.same-assets.com/1659231609/1016863781.png"
                alt="Dating couple"
                className="w-full rounded-lg"
              />
            </div>

            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                💕 Want to impress your crush effortlessly? Our AI dating GPT, trained on countless successful dating cases, offers proven chat techniques tailored to your unique personality. Whether you're shy or outgoing, you'll quickly master the art of flirting and make incredible strides in your dating life! 💕
              </p>

              <p className="text-gray-700 leading-relaxed">
                🔒 Worried about privacy? Don't be! RIZZ AI never save your chat records or screenshots. Share your dating stories freely with our AI coach and receive honest advice without compromising your privacy. With this trustworthy dating assistant, you can fully enjoy the exciting journey of love! 💕
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Comments about <span className="text-pink-600">RIZZ AI Assistant</span>
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <img
                    src="https://ext.same-assets.com/1659231609/4072378790.png"
                    alt="John Miller"
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold">John Miller</h4>
                    <p className="text-sm text-gray-500">Feb, 15th 2024</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  RIZZ AI's personalized advice helped me gain confidence and improve my communication skills. Thanks to RIZZ AI, I'm now in a happy, fulfilling relationship!
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <img
                    src="https://ext.same-assets.com/1659231609/1257717182.png"
                    alt="Emily Davis"
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold">Emily Davis</h4>
                    <p className="text-sm text-gray-500">May, 11th 2024</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  As someone who's always been shy, RIZZ GPT taught me how to initiate engaging conversations and build genuine connections. It's like having a supportive best friend!
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <img
                    src="https://ext.same-assets.com/1659231609/4211005280.png"
                    alt="Sophia Thompson"
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold">Sophia Thompson</h4>
                    <p className="text-sm text-gray-500">May, 15th 2024</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  RIZZ GPT is not just a dating coach; it's a tool for personal growth. It improved my dating life and communication skills while maintaining my privacy
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Frequently QA About <span className="text-pink-600">RIZZ AI Assistant</span> & <span className="text-pink-600">AI Dating</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Q: What is RIZZ AI and how does it revolutionize AI dating?</h3>
              <p className="text-gray-700">
                A: RIZZ AI is a cutting-edge artificial intelligence platform specifically designed for enhancing dating experiences. By leveraging advanced language models similar to RIZZ GPT, RIZZ AI revolutionizes AI dating by providing personalized conversation starters, flirting tips, and relationship advice.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: How does RIZZ GPT differ from other AI chatbots in the realm of AI dating?</h3>
              <p className="text-gray-700">
                A: RIZZ GPT sets itself apart in the AI dating landscape by offering a unique blend of natural language processing and emotional intelligence. Unlike generic chatbots, RIZZ GPT is specifically trained on dating scenarios, allowing it to understand nuanced social cues and provide context-appropriate responses.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: Can RIZZ AI help improve my dating profile and online presence?</h3>
              <p className="text-gray-700">
                A: Absolutely! RIZZ AI is equipped with advanced algorithms that analyze successful dating profiles and online interactions. By utilizing RIZZ AI, you can receive tailored suggestions to optimize your dating profile, select the most appealing photos, and craft engaging bios.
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
