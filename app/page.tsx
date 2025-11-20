import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Wrench, Car, ShieldCheck, ClipboardCheck, CarFront, TruckIcon, CheckCircle, Clock, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  const services = [
    {
      icon: Wrench,
      title: "Đội ngũ Sửa xe chất lượng",
      description: "Làm xe CŨ như MỚI",
    },
    {
      icon: ShieldCheck,
      title: "Body Shop",
      description: "Giải quyết vấn đề Bảo Hiểm, Accident",
    },
    {
      icon: ClipboardCheck,
      title: "Làm Inspection",
      description: "Có người giải thích bằng tiếng Việt",
    },
    {
      icon: CarFront,
      title: "Xe Rental",
      description: "Có Xe Rental cho khách Ngay và Liền",
    },
    {
      icon: TruckIcon,
      title: "Xe Tow 24/7",
      description: "Có Xe Tow cho khách khi cần, không ngại đường xa",
    },
    {
      icon: Car,
      title: "Chăm sóc khách hàng",
      description: "Đội ngũ nhân viên thân thiện, nhiệt tình",
    },
  ]

  return (
    <div className="min-h-screen bg-zinc-900">
      <Navigation />

      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/high-end-luxury-car-wheel-close-up-dark-automotive.jpg"
            alt="Premium car"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-zinc-900/80 to-blue-900/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-600/50 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 animate-fade-in-up">
            <Award className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />
            <span className="text-red-500 text-xs sm:text-sm font-semibold">1856 Dorchester Ave, Boston MA</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 text-balance animate-fade-in-up [animation-delay:100ms] px-2">
            Chuyên gia <span className="text-red-600">Sửa chữa</span> xe hơi.
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-zinc-300 mb-6 sm:mb-8 max-w-3xl mx-auto text-balance animate-fade-in-up [animation-delay:200ms] px-4">
            Từ Body Shop, Inspection đến Rental. Chúng tôi làm xe của bạn như mới.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up [animation-delay:300ms] px-4">
            <Button
              asChild
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white text-base sm:text-lg px-6 sm:px-8 shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all hover:scale-105 w-full sm:w-auto"
            >
              <Link href="/quote">Báo Giá Ngay</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-zinc-600 text-white hover:bg-blue-900/50 text-base sm:text-lg px-6 sm:px-8 bg-transparent hover:border-blue-600 transition-all w-full sm:w-auto"
            >
              <Link href="/auto">Xem Dịch Vụ</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 border-y border-zinc-800">
        <div className="container mx-auto px-4 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                <div className="text-3xl sm:text-4xl font-bold text-white">1000+</div>
              </div>
              <p className="text-sm sm:text-base text-zinc-400">Xe Đã Sửa</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                <div className="text-3xl sm:text-4xl font-bold text-white">7+</div>
              </div>
              <p className="text-sm sm:text-base text-zinc-400">Năm Kinh Nghiệm</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                <div className="text-3xl sm:text-4xl font-bold text-white">100%</div>
              </div>
              <p className="text-sm sm:text-base text-zinc-400">Khách Hàng Hài Lòng</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-zinc-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-red-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Dịch Vụ Của Chúng Tôi
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2 mb-3 sm:mb-4 px-4">
              Chuyên Môn Auto
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg px-4">
              Dịch vụ sửa chữa chuyên nghiệp với nhiều năm kinh nghiệm
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-zinc-800/50 backdrop-blur border-zinc-700 hover:border-red-600 transition-all duration-300 hover:shadow-lg hover:shadow-red-600/20 hover:-translate-y-1 group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="bg-red-600/10 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-red-600/20 transition-colors">
                    <service.icon className="w-7 h-7 sm:w-8 sm:h-8 text-red-500" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-sm sm:text-base text-zinc-400 mb-4">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-zinc-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-red-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">Hình Ảnh</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2 mb-3 sm:mb-4 px-4">
              Công Việc Gần Đây
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg px-4">Xem các dự án đã hoàn thành</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto mb-6 sm:mb-8">
            <div className="relative aspect-square sm:col-span-2 sm:row-span-2 rounded-xl overflow-hidden group">
              <Image
                src="/before-and-after-car-wheel-restoration-damaged-whe.jpg"
                alt="Dự án 1"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                <span className="text-red-500 font-semibold text-xs sm:text-sm mb-1 sm:mb-2">DỰ ÁN NỔI BẬT</span>
                <p className="text-white font-bold text-xl sm:text-2xl mb-1 sm:mb-2">Sửa Chữa Body Shop</p>
                <p className="text-zinc-300 text-xs sm:text-sm">Phục hồi hoàn toàn sau tai nạn</p>
              </div>
            </div>

            <div className="relative aspect-square rounded-xl overflow-hidden group">
              <Image
                src="/powder-coated-car-wheels-glossy-black-finish-premi.jpg"
                alt="Dự án 2"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                <div className="p-3 sm:p-4">
                  <span className="text-red-500 text-xs font-semibold">SƠN XE</span>
                  <p className="text-white font-semibold text-sm sm:text-base">Hoàn Thiện Bóng</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-square rounded-xl overflow-hidden group">
              <Image
                src="/cnc-machined-car-wheel-precision-finish-automotive.jpg"
                alt="Dự án 3"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                <div className="p-3 sm:p-4">
                  <span className="text-red-500 text-xs font-semibold">SỬA CHỮA</span>
                  <p className="text-white font-semibold text-sm sm:text-base">Công Việc Chính Xác</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-square sm:col-span-2 rounded-xl overflow-hidden group">
              <Image
                src="/restored-alloy-wheels-custom-color-powder-coating.jpg"
                alt="Dự án 4"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                <div className="p-4 sm:p-6">
                  <span className="text-red-500 text-xs font-semibold">MÀU TÙY CHỈNH</span>
                  <p className="text-white font-bold text-lg sm:text-xl">Hoàn Thiện Màu Xanh</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center px-4">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-zinc-600 text-white hover:bg-zinc-800 bg-transparent hover:border-red-600 transition-all w-full sm:w-auto"
            >
              <Link href="/projects">Xem Tất Cả Dự Án</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury-sports-car-wheels-close-up-dramatic-lightin.jpg"
            alt="CTA Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-red-900/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 text-balance">
            Sẵn sàng để <span className="text-red-600">sửa chữa</span> xe của bạn?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Liên hệ với chúng tôi ngay hôm nay để được báo giá miễn phí
          </p>
          <Button
            asChild
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white text-lg sm:text-xl px-8 sm:px-12 py-5 sm:py-6 shadow-2xl shadow-red-600/40 hover:shadow-red-600/60 transition-all hover:scale-105 w-full sm:w-auto mx-4"
          >
            <Link href="/quote">Bắt Đầu Báo Giá Ngay</Link>
          </Button>
        </div>
      </section>

      <footer className="bg-zinc-950 border-t border-zinc-800 py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">D & L Auto</h3>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Đối tác đáng tin cậy của bạn cho tất cả các dịch vụ sửa chữa xe hơi. Với nhiều năm kinh nghiệm và tay
                nghề cao, chúng tôi đảm bảo xe của bạn như mới.
              </p>
            </div>

            <div>
              <h4 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Liên Kết</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/auto"
                    className="text-sm sm:text-base text-zinc-400 hover:text-red-600 transition-colors"
                  >
                    Auto
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    className="text-sm sm:text-base text-zinc-400 hover:text-red-600 transition-colors"
                  >
                    Dự Án
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-sm sm:text-base text-zinc-400 hover:text-red-600 transition-colors"
                  >
                    Về Chúng Tôi
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm sm:text-base text-zinc-400 hover:text-red-600 transition-colors"
                  >
                    Liên Hệ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Thông Tin Liên Hệ</h4>
              <div className="space-y-2 text-sm sm:text-base text-zinc-400">
                <p>
                  <span className="font-semibold text-white">Địa chỉ:</span>
                  <br />
                  1856 Dorchester Ave
                  <br />
                  Boston, MA
                </p>
                <p>
                  <span className="font-semibold text-white">Email:</span>
                  <br />
                  <a href="mailto:info@dlauto.com" className="hover:text-red-600 transition-colors break-all">
                    info@dlauto.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-zinc-500">
            <p>&copy; {new Date().getFullYear()} D & L Auto. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
