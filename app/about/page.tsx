import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle, Shield, Phone } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-900">
      <Navigation />

      <section className="pt-32 pb-12 sm:pb-16 bg-zinc-900">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-red-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">Về Chúng Tôi</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-2 mb-3 sm:mb-4 px-4">
              D&L Auto Body Shop
            </h1>
            <p className="text-zinc-400 text-base sm:text-lg px-4 max-w-3xl mx-auto leading-relaxed">
              D&L Auto offers high quality repairs and is an auto body repair industry leader for customer satisfaction
              ratings. Our D&L Auto shop take pride in offering a clean and inviting environment. We feature
              state-of-the-art unibody and frame repair equipment, as well as expert painting, so you can rest assured
              your car will be fixed quickly and hassle-free.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-zinc-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Quy Trình Sửa Chữa</h2>
            <p className="text-zinc-400 text-base sm:text-lg">Chúng tôi tuân theo quy trình chuyên nghiệp 4 bước</p>
          </div>

          <div className="max-w-5xl mx-auto mb-12">
            <Image
              src="/repair-process.png"
              alt="Repair Process"
              width={1200}
              height={400}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-zinc-900">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4">Paintless Dent Repair</h3>
              <p className="text-zinc-300 leading-relaxed">
                Auto Collision Repair always starts with a thorough assessment of damages. If the extent and location of
                your vehicle's damage allows it, then paintless dent repair is a quick and affordable solution to having
                your car fixed. It's a great option for minor dings and dents.
              </p>
            </div>

            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4">Conventional Repair</h3>
              <p className="text-zinc-300 leading-relaxed">
                For damages that do not allow for paintless dent repair, D&L Body Shop offers Conventional Repair as
                well, which includes expert structural and body repairs, followed by paint and refinish. This process
                usually takes a lot longer than PDR.
              </p>
            </div>

            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Phone className="w-6 h-6 text-red-500" />
                24/7 Assistance
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                Going the extra mile is what we do. At D&L Auto, you can count on us to help with towing your car,
                vehicle drop-off and liaising with your insurance company so you don't experience any more headaches.
              </p>
            </div>

            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-red-500" />
                Expert Assessment
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                The quality of damage assessment is as important as the quality of repairs. Our expert technicians will
                carefully evaluate the vehicle for both visible and hidden damage to ensure a correct repair project.
              </p>
            </div>

            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6 text-red-500" />
                Quality Above All
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                We take pride in all work we perform, which is why we constantly conduct quality inspections at
                different stages of the repair process, including quality control and quality assurance inspections.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-zinc-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Cam Kết Của Chúng Tôi</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4">State-of-the-art Repairs</h3>
              <p className="text-zinc-300 leading-relaxed">
                We guarantee you expertise and professionalism. Using state of the art equipment, our highly trained and
                experienced technicians will conduct auto body repairs to fix the vehicle's frame, fenders or doors. At
                D&L Auto, we provide an expert color matching system to paint and refinish your vehicle after repair.
              </p>
            </div>

            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4">Full Control</h3>
              <p className="text-zinc-300 leading-relaxed">
                We won't do anything without you. After damage assessment, you'll be provided with a detailed repair
                plan and options, so that you can choose what's best for you. During the entire process, we will
                constantly keep you updated with the repair status of your car or any developments.
              </p>
            </div>

            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4">Excellent Customer Service</h3>
              <p className="text-zinc-300 leading-relaxed">
                We understand the stress and frustration of having your vehicle in the shop, so we will make the process
                as easy as possible for you and our customer service will always be ready to assist and answer any
                questions you may have.
              </p>
            </div>

            <div className="bg-zinc-800/50 rounded-xl p-6 sm:p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold text-white mb-4">No Bureaucracy</h3>
              <p className="text-zinc-300 leading-relaxed">
                The last thing you need after being involved in a collision or having your car damaged is to have to
                deal with your insurance, or any paperwork for that matter. We will take care of everything for you and
                guarantee a stressless process.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6 shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all hover:scale-105"
            >
              <Link href="/quote">Báo Giá Miễn Phí</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-zinc-950 border-t border-zinc-800 py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 text-center text-xs sm:text-sm text-zinc-500">
          <p>&copy; {new Date().getFullYear()} D & L Auto. Tất cả quyền được bảo lưu.</p>
        </div>
      </footer>
    </div>
  )
}
