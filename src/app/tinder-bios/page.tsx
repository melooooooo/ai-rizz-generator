import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Menu, Target, Sparkles, MessageCircle, Star, Camera, Upload } from "lucide-react"
import Link from "next/link"

export default function TinderBiosPage() {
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
              <span className="text-pink-600">Free Tinder Bios & Dating Bios</span> AI Generator
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Create an attractive dating profile in 3 seconds
            </p>
          </div>

          {/* Generator Interface */}
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-6 mb-6 min-h-[300px] flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Upload className="h-10 w-10 text-white" />
                    </div>
                    <p className="text-gray-500 mb-4">
                      Upload your photos to generate personalized dating bios
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 mb-4">
                  <Button className="w-full py-6 bg-gray-700 hover:bg-gray-800">
                    Upload Chat Screenshot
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
                src="https://ext.same-assets.com/1659231609/1094835780.png"
                alt="Tinder bios illustration"
                className="w-full max-w-md mx-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                💌 What is Tinder Bios & Dating Bios AI Generator?
              </h2>
              <p className="text-lg mb-6 opacity-90">
                The Tinder Bios & Dating Bios AI Generator is an innovative tool designed to enhance your online dating profiles. By using advanced AI technology, it crafts personalized and captivating Tinder Bios and Dating Bios that highlight your unique personality and interests. This generator helps you stand out in the crowded online dating scene by creating bios that attract more matches and spark engaging conversations.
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
            Enhance Your Dating Profile with the Tinder Bios & Dating Bios AI Generator
          </h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              In the fast-paced world of online dating, first impressions are crucial. Your Tinder Bios and Dating Bios are the gateways to capturing interest and sparking connections. With RIZZ AI's Tinder Bios & Dating Bios AI Generator, you can effortlessly create captivating profiles that highlight your unique personality and attract more matches.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Why Choose Our Tinder Bios & Dating Bios AI Generator?</h3>
            <p className="text-gray-700 mb-4">
              Our AI generator is designed to transform your dating experience by crafting bios that resonate with potential matches. Whether you're new to online dating or a seasoned user looking to refresh your profile, our tool provides the creativity and personalization you need to stand out.
            </p>
            <p className="text-gray-700 mb-6">
              By using advanced AI technology, our generator analyzes your interests and personality traits to create bios that are not only engaging but also authentic. This ensures that your Tinder Bios and Dating Bios reflect who you are, making it easier to connect with like-minded individuals.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Real-Life Scenarios: How Our Generator Makes a Difference</h3>
            <p className="text-gray-700 mb-4">
              Imagine you're setting up a new Tinder profile. You want to make a great first impression but struggle to find the right words. Our Tinder Bios AI Generator takes the guesswork out of the process, providing you with a variety of bio options that highlight your best qualities.
            </p>
            <p className="text-gray-700 mb-6">
              Consider a scenario where you've been using the same dating bio for months with little success. By refreshing your profile with our Dating Bios AI Generator, you can inject new life into your online presence, attracting more attention and increasing your chances of finding meaningful connections.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Success Stories: Users Who Transformed Their Dating Experience</h3>
            <p className="text-gray-700 mb-4">
              Take Emily, for example. She was frustrated with her lack of matches on Tinder. After using our Tinder Bios AI Generator, she noticed a significant increase in interest from potential matches. Her new bio accurately reflected her personality, leading to more engaging conversations and successful dates.
            </p>
            <p className="text-gray-700 mb-4">
              Then there's Alex, who struggled to convey his interests in a concise and appealing way. Our Dating Bios AI Generator helped him create a bio that not only showcased his hobbies but also invited others to share their own interests. This led to more meaningful interactions and a successful dating journey.
            </p>
            <p className="text-gray-700 mb-6">
              Another user, Sarah, wanted to add a touch of humor to her profile but didn't know how to do it effectively. With our generator, she crafted a witty and charming bio that drew attention and sparked laughter, making her more approachable and relatable.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Frequently QA About <span className="text-pink-600">Free Tinder Bios & Dating Bios AI Generator</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Q: How does the Tinder Bios & Dating Bios AI Generator work?</h3>
              <p className="text-gray-700">
                A: Our AI generator uses advanced algorithms to analyze your personality traits and interests. It then crafts personalized and engaging Tinder Bios and Dating Bios that reflect your unique qualities, helping you stand out in the online dating scene.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: Can I customize the bios generated by the AI?</h3>
              <p className="text-gray-700">
                A: Absolutely! While our AI provides you with a variety of bio options, you have the flexibility to edit and customize them to better fit your style and preferences. This ensures that your profile remains authentic and true to who you are.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: How often should I update my Tinder Bio or Dating Bio?</h3>
              <p className="text-gray-700">
                A: It's a good idea to refresh your bios periodically to keep your profile interesting and relevant. Updating your bio every few months or whenever there are significant changes in your life can help maintain engagement and attract new matches.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: Is the Tinder Bios & Dating Bios AI Generator suitable for all dating platforms?</h3>
              <p className="text-gray-700">
                A: Yes, while the generator is optimized for Tinder, the bios it creates are versatile and can be used across various dating platforms. Whether you're on Bumble, Hinge, or any other dating app, our AI-generated bios can enhance your profile and improve your chances of making meaningful connections.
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
