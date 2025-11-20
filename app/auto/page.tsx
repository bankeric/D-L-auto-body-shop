"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Wrench, ShieldCheck, ClipboardCheck, CarFront, TruckIcon, Car } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function AutoPage() {
  const [selectedService, setSelectedService] = useState<number | null>(null)

  const services = [
    {
      icon: Wrench,
      title: "Đội ngũ Sửa xe chất lượng - Làm xe CŨ như MỚI",
      shortDesc: "Dịch vụ sửa chữa chuyên nghiệp",
      fullDesc: (
        <div className="space-y-4 text-zinc-300">
          <p>
            Downtime is lost time. Our highly trained technicians will get your vehicles road-ready and back in service
            as quickly as possible.
          </p>
          <p>
            A fresh rebranding can help maximize the resale value of your lease turn-ins and enhance older vehicles for
            quick sale. D&L AUTO helps you select cost-effective solutions that maximize profits no matter what the
            vehicle's value.
          </p>
          <p>
            We structurally restore vehicles and make them look new again so you can earn top dollar at auction. We
            apply only-necessary repairs and "just enough" polish to older and lower-value cars so you can move them out
            of inventory quickly.
          </p>
        </div>
      ),
    },
    {
      icon: ShieldCheck,
      title: "Body Shop giải quyết vấn đề Bảo Hiểm, Accident",
      shortDesc: "Xử lý bảo hiểm và tai nạn",
      fullDesc: (
        <div className="space-y-4 text-zinc-300">
          <p>
            D&L Auto Body Repair Insurance has the industry's most qualified experienced insurance team dedicated to
            handle all of your needs quickly and efficiently with personal, professional service, with a collective 10
            years of direct insurance company experience.
          </p>
          <p>
            We offer a single point of contact for insurance carriers, operated collision repair facilities making it
            easy and efficient for them to work with our store.
          </p>
          <p>
            When it comes to repairing collision damage, our goal is to make repairs quickly to minimize lost revenue.
            Our customers include car rental and leasing companies. We stand behind our work 100% and offer these
            advantages:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Complete collision and spot repair</li>
            <li>Client control of claims process</li>
            <li>Direct access to OEM and aftermarket parts</li>
            <li>DRP relationships with major insurance carriers</li>
            <li>Cost control</li>
            <li>Save money and leverage the convenience of one source, one call, one bill</li>
          </ul>
        </div>
      ),
    },
    {
      icon: ClipboardCheck,
      title: "Làm Inspection (có người giải thích bằng tiếng Việt)",
      shortDesc: "Kiểm tra xe với hỗ trợ tiếng Việt",
      fullDesc: (
        <div className="space-y-4 text-zinc-300">
          <p>
            Chúng tôi cung cấp dịch vụ inspection chuyên nghiệp với đội ngũ nhân viên nói tiếng Việt, giúp bạn hiểu rõ
            tình trạng xe và các vấn đề cần khắc phục.
          </p>
          <p>
            Dịch vụ inspection của chúng tôi bao gồm kiểm tra toàn diện tất cả các hệ thống quan trọng của xe, đảm bảo
            xe của bạn an toàn và đạt tiêu chuẩn.
          </p>
        </div>
      ),
    },
    {
      icon: CarFront,
      title: "Có Xe Rental cho khách Ngay và Liền",
      shortDesc: "Dịch vụ cho thuê xe tại chỗ",
      fullDesc: (
        <div className="space-y-4 text-zinc-300">
          <p>
            Khi xe của bạn đang được sửa chữa, chúng tôi cung cấp dịch vụ cho thuê xe ngay lập tức để đảm bảo bạn không
            bị gián đoạn trong công việc và cuộc sống hàng ngày.
          </p>
          <p>Xe rental của chúng tôi được bảo dưỡng kỹ lưỡng và sẵn sàng sử dụng ngay khi bạn cần.</p>
        </div>
      ),
    },
    {
      icon: TruckIcon,
      title: "Có Xe Tow cho khách khi cần, không ngại đường xa, 24/7",
      shortDesc: "Dịch vụ cứu hộ 24/7",
      fullDesc: (
        <div className="space-y-4 text-zinc-300">
          <p>
            Dịch vụ xe tow của chúng tôi hoạt động 24/7, sẵn sàng hỗ trợ bạn bất cứ lúc nào, bất cứ nơi đâu. Chúng tôi
            không ngại đường xa và luôn đặt sự an toàn của khách hàng lên hàng đầu.
          </p>
          <p>Đội ngũ tài xế chuyên nghiệp của chúng tôi sẽ đến nhanh chóng và xử lý xe của bạn một cách cẩn thận.</p>
        </div>
      ),
    },
    {
      icon: Car,
      title: "Đội ngũ nhân viên chăm sóc khách hàng thân thiện, nhiệt tình",
      shortDesc: "Chăm sóc khách hàng tận tâm",
      fullDesc: (
        <div className="space-y-4 text-zinc-300">
          <p>
            Đặc biệt: Đội ngũ nhân viên chăm sóc khách hàng thân thiện, nhiệt tình và luôn đặt khách hàng lên hàng đầu.
          </p>
          <p>
            Chúng tôi hiểu rằng việc sửa xe có thể gây căng thẳng, vì vậy chúng tôi cam kết làm cho quá trình này trở
            nên dễ dàng và thoải mái nhất có thể cho bạn.
          </p>
          <p>
            Đội ngũ của chúng tôi luôn sẵn sàng trả lời mọi câu hỏi và cung cấp thông tin cập nhật về tình trạng sửa
            chữa xe của bạn.
          </p>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-zinc-900">
      <Navigation />

      <section className="pt-32 pb-12 sm:pb-16 lg:pb-20 bg-zinc-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-red-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Dịch Vụ Của Chúng Tôi
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-2 mb-3 sm:mb-4 px-4">
              Auto Services
            </h1>
            <p className="text-zinc-400 text-base sm:text-lg px-4 max-w-3xl mx-auto">
              Dịch vụ sửa chữa và chăm sóc xe hơi chuyên nghiệp tại Boston
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-zinc-800/50 backdrop-blur border-zinc-700 hover:border-red-600 transition-all duration-300 hover:shadow-lg hover:shadow-red-600/20 hover:-translate-y-1 group cursor-pointer"
                onClick={() => setSelectedService(index)}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="bg-red-600/10 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-red-600/20 transition-colors">
                    <service.icon className="w-7 h-7 sm:w-8 sm:h-8 text-red-500" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-sm sm:text-base text-zinc-400 mb-4">{service.shortDesc}</p>
                  <Button
                    variant="outline"
                    className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent transition-all w-full"
                  >
                    Xem Chi Tiết
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={selectedService !== null} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="bg-zinc-800 text-white border-zinc-700 max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white mb-4">
              {selectedService !== null && services[selectedService].title}
            </DialogTitle>
            <DialogDescription className="text-base">
              {selectedService !== null && services[selectedService].fullDesc}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <footer className="bg-zinc-950 border-t border-zinc-800 py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 text-center text-xs sm:text-sm text-zinc-500">
          <p>&copy; {new Date().getFullYear()} D & L Auto. Tất cả quyền được bảo lưu.</p>
        </div>
      </footer>
    </div>
  )
}
