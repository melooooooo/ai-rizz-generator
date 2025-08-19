import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Menu, Target, Sparkles, MessageCircle, Star, Camera } from "lucide-react"
import Link from "next/link"

export default function RizzLinesPage() {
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
              <span className="text-pink-600">Rizz Lines</span> AI Generator
            </h1>
            <p className="text-lg text-gray-600">
              Free RIZZ Lines AI Generator For a better date
            </p>
          </div>

          {/* Generator Interface */}
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-6 mb-6 min-h-[300px] flex items-center justify-center">
                  <p className="text-gray-500 text-center">
                    Your generated rizz lines will appear here...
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
                src="https://ext.same-assets.com/1659231609/1649375353.png"
                alt="Rizz lines illustration"
                className="w-full max-w-md mx-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                💌 What is RIZZ Lines AI Generator?
              </h2>
              <p className="text-lg mb-6 opacity-90">
                RIZZ Lines AI Generator is an innovative tool that leverages artificial intelligence to create engaging and personalized RIZZ Lines, helping users enhance their dating interactions. Whether you're looking for the perfect pickup line or a conversation starter, this generator provides tailored suggestions to boost your confidence and success in dating.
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
            Enhance Your Dating Experience with RIZZ Line
          </h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              In the dynamic world of dating, standing out can be challenging. That's where RIZZ Line comes in, an innovative feature of the RIZZ AI platform designed to empower your dating game. By leveraging cutting-edge AI technology, RIZZ Line generates captivating and personalized pickup lines that resonate with your unique style and the preferences of your potential matches.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Why Choose RIZZ Line?</h3>
            <p className="text-gray-700 mb-6">
              In the fast-paced dating scene, first impressions are everything. RIZZ Line helps you make a memorable impact right from the start. Our AI-driven tool crafts lines that not only break the ice but also spark meaningful conversations. Whether you're shy, busy, or simply looking for fresh ideas, RIZZ Line offers the perfect solution to engage with confidence and charm.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Real-Life Scenarios Where RIZZ Line Shines</h3>
            <p className="text-gray-700 mb-4">
              Imagine you're about to send a message to someone new on a dating app. You want to be witty and intriguing, but words escape you. With RIZZ Line, you can generate a selection of lines tailored to your match's profile, interests, and your own personality. From playful banter to thoughtful compliments, RIZZ Line ensures your messages stand out.
            </p>
            <p className="text-gray-700 mb-6">
              Consider a scenario where you're preparing for a first date. You want to keep the conversation lively and engaging. RIZZ Line provides you with conversation starters that are not only relevant but also personalized to keep the dialogue flowing smoothly, helping you create a memorable connection.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Success Stories with RIZZ Line</h3>
            <p className="text-gray-700 mb-4">
              Many users have transformed their dating experiences with RIZZ Line. Take Sarah, for example, who struggled with starting conversations on dating apps. With RIZZ Line, she found herself more confident and received positive feedback from her matches, leading to more engaging and successful interactions.
            </p>
            <p className="text-gray-700 mb-6">
              Then there's Mike, who used RIZZ Line to prepare for his dates. The personalized lines and conversation starters helped him feel at ease and focus on enjoying the moment, resulting in more meaningful connections and a thriving dating life.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Frequently QA About <span className="text-pink-600">Rizz Lines AI Generator</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Q: How does RIZZ Line generate personalized pickup lines?</h3>
              <p className="text-gray-700">
                A: RIZZ Line uses advanced AI algorithms to analyze user profiles, preferences, and trending topics. By leveraging this data, it crafts pickup lines that are tailored to resonate with both you and your potential matches, ensuring a unique and engaging approach.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: Can RIZZ Line be used for all types of dating platforms?</h3>
              <p className="text-gray-700">
                A: Yes, RIZZ Line is versatile and can be used across various dating platforms, whether you are communicating through apps, websites, or social media. It adapts to different contexts to provide suitable and effective pickup lines.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: Is RIZZ Line suitable for people who are shy or new to dating?</h3>
              <p className="text-gray-700">
                A: Absolutely! RIZZ Line is designed to help anyone, regardless of their experience level. It provides creative and confidence-boosting lines that make it easier for shy individuals or dating newcomers to start and maintain engaging conversations.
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
