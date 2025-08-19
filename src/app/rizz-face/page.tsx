import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Menu, Target, Sparkles, MessageCircle, Star, Camera, TrendingUp, Eye } from "lucide-react"
import Link from "next/link"

export default function RizzFacePage() {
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

      {/* Hero Section */}
      <div className="gradient-bg py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Transform Your Dating Photo with AI
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Get professional-quality photos that attract more matches. Our AI technology enhances your appearance while keeping you authentic.
              </p>

              <div className="flex items-center gap-3 mb-8 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gray-400 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gray-500 rounded-full border-2 border-white"></div>
                </div>
                <span className="text-pink-600 font-semibold">9,999+ Happy Users Trust and Love iHeadshot</span>
              </div>

              <Button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-6 text-lg">
                Generate Your Headshots ✨
              </Button>
            </div>

            <div className="relative">
              <div className="grid grid-cols-3 gap-4 mb-4">
                <img src="https://ext.same-assets.com/1659231609/3248469151.webp" alt="Before" className="w-full rounded-lg" />
                <img src="https://ext.same-assets.com/1659231609/3248469151.webp" alt="Before" className="w-full rounded-lg" />
                <img src="https://ext.same-assets.com/1659231609/3248469151.webp" alt="Before" className="w-full rounded-lg" />
              </div>
              <div className="text-center mb-4">
                <span className="text-sm text-gray-500">Upload a few selfies</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://ext.same-assets.com/1659231609/303164253.webp" alt="After Male" className="w-full rounded-lg" />
                <img src="https://ext.same-assets.com/1659231609/303164253.webp" alt="After Female" className="w-full rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Logos */}
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 mb-8 font-bold">Recommended by users of the following platforms</p>
          <div className="flex justify-center items-center gap-8 flex-wrap opacity-60">
            <img src="https://ext.same-assets.com/1659231609/533690683.webp" alt="Yahoo" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/530308014.webp" alt="LinkedIn" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/3533247889.webp" alt="Indeed" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/564722217.webp" alt="Slack" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/1970889279.webp" alt="Facebook" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/3151238690.webp" alt="Tinder" className="h-8" />
            <img src="https://ext.same-assets.com/1659231609/3663245123.webp" alt="Meetup" className="h-8" />
          </div>
        </div>
      </section>

      {/* Why RIZZ Photo Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Why RIZZ Photo Works
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">3x More Matches</h3>
              <p className="text-gray-600">Users report up to 300% increase in matches after updating their profile with RIZZ Photo images.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">AI Enhancement</h3>
              <p className="text-gray-600">Our AI subtly enhances your best features while maintaining your natural look and authenticity.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Eye className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Attention-Grabbing</h3>
              <p className="text-gray-600">Stand out from the crowd with professional-looking photos that catch the eye and make people stop scrolling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What is Section */}
      <section className="pink-gradient-bg py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src="https://ext.same-assets.com/1659231609/944671155.png"
                alt="RIZZ Face illustration"
                className="w-full max-w-md mx-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                💌 What is RIZZ Face AI Assistant?
              </h2>
              <p className="text-lg mb-6 opacity-90">
                RIZZ Face AI Assistant is a personalized tool designed to enhance your profile pictures by providing expert optimization suggestions. It uses advanced AI technology to analyze your photos and recommend improvements, ensuring your social media presence is more attractive and engaging. Whether you're looking to update your dating profile or simply want to make a great first impression online, RIZZ Face AI Assistant helps you put your best face forward.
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
            Enhance Your Online Presence with RIZZ Face AI Assistant
          </h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              In today's digital age, your online presence is more important than ever, especially when it comes to dating. The RIZZ Face AI Assistant is here to help you optimize your profile pictures, ensuring you make the best impression possible. Whether you're new to online dating or looking to refresh your image, RIZZ Face provides the tools you need to stand out and attract genuine connections.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Why Choose RIZZ Face?</h3>
            <p className="text-gray-700 mb-6">
              RIZZ Face is not just another photo editing tool; it's a comprehensive AI-driven assistant designed to enhance your profile pictures with precision and insight. By analyzing key features of your photos, RIZZ Face offers personalized suggestions to improve lighting, composition, and overall appeal. This ensures that your personality shines through, making your profile more attractive to potential matches.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Real-World Applications: How RIZZ Face Makes a Difference</h3>
            <p className="text-gray-700 mb-4">
              Imagine you're about to upload a new profile picture on a dating app. You want it to capture your best features but aren't sure if it does. RIZZ Face provides immediate feedback, helping you adjust your photo for optimal impact. From suggesting the best angles to enhancing colors, RIZZ Face ensures your image is as appealing as possible.
            </p>
            <p className="text-gray-700 mb-4">
              Consider Sarah, who struggled with getting matches on her dating profile. After using RIZZ Face, she received detailed suggestions on how to tweak her photos. The result? A noticeable increase in profile views and meaningful interactions, leading to successful dates.
            </p>
            <p className="text-gray-700 mb-6">
              Then there's Mark, who wanted to update his LinkedIn profile picture to reflect a more professional image. RIZZ Face helped him adjust the lighting and background, creating a polished look that impressed his network and potential employers.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Success Stories: Transform Your Dating Experience</h3>
            <p className="text-gray-700 mb-4">
              Emily was hesitant to join online dating, fearing her photos wouldn't do her justice. After using RIZZ Face, she received a flood of compliments on her updated profile picture, which accurately reflected her vibrant personality. This led to engaging conversations and successful dates.
            </p>
            <p className="text-gray-700 mb-4">
              Alex, on the other hand, wanted to add a touch of creativity to his photos. RIZZ Face provided unique suggestions that highlighted his artistic side, attracting matches who shared similar interests and passions.
            </p>
            <p className="text-gray-700 mb-6">
              Mike, a frequent traveler, used RIZZ Face to enhance his travel photos for his dating profile. The AI's suggestions helped him emphasize the adventurous aspects of his lifestyle, leading to connections with fellow travel enthusiasts.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Frequently QA About <span className="text-pink-600">Free RIZZ Face AI Assistant</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Q: How does RIZZ Face improve my profile pictures?</h3>
              <p className="text-gray-700">
                A: RIZZ Face uses advanced AI technology to analyze your photos and provide personalized suggestions for enhancements. This includes adjustments to lighting, composition, and other elements to ensure your profile pictures are more attractive and engaging.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: Can I use RIZZ Face for any type of social media profile?</h3>
              <p className="text-gray-700">
                A: Yes, RIZZ Face is versatile and can be used to optimize photos for various social media platforms, including dating apps, LinkedIn, Instagram, and more. It helps you create a strong visual presence across all your online profiles.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: Is RIZZ Face easy to use for someone with no technical skills?</h3>
              <p className="text-gray-700">
                A: Absolutely! RIZZ Face is designed to be user-friendly, with a straightforward interface that makes it easy for anyone to upload photos and receive enhancement suggestions without needing any technical expertise.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Q: How quickly can I see results with RIZZ Face?</h3>
              <p className="text-gray-700">
                A: The analysis and suggestions provided by RIZZ Face are immediate, allowing you to quickly apply the recommended changes and see improvements in your profile pictures almost instantly.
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
