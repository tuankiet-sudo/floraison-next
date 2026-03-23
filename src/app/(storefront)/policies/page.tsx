"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const faqs = [
  {
    question: "Nước hoa Floraison có phải là hàng chính hãng không?",
    answer: "Tất cả sản phẩm tại Floraison đều được nhập khẩu chính ngạch hoặc phân phối trực tiếp từ nhà sản xuất."
  },
  {
    question: "Làm sao để nước hoa lưu hương lâu hơn?",
    answer: "Theo các chuyên gia về mùi hương, bạn nên xịt nước hoa lên các điểm mạch đập như cổ, cổ tay, sau gáy. Tránh chà xát mạnh sau khi xịt vì sẽ làm vỡ các phân tử hương. Có thể thoa một lớp lotion dưỡng ẩm không mùi trước khi xịt để da giữ hương tốt hơn."
  },
  {
    question: "Floraison có cửa hàng trải nghiệm trực tiếp không?",
    answer: "Hiện tại Floraison có Flagship Store tại trung tâm Hà Nội (Quận Hoàn Kiếm) và TP.HCM (Quận 1). Tại đây, bạn có thể trực tiếp trải nghiệm toàn bộ các mùi hương trong không gian thiết kế độc bản."
  },
  {
    question: "Nếu nhận hàng bị vỡ hoặc lỗi vòi xịt thì sao?",
    answer: "Bạn vui lòng quay lại video unbox sản phẩm. Nếu có bất kỳ lỗi nào từ phía nhà sản xuất hoặc do quá trình vận chuyển (nứt vỡ, hỏng vòi xịt), chúng tôi sẽ lập tức đổi sản phẩm mới miễn phí 100% trong vòng 7 ngày."
  }
];

export default function PoliciesPage() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <main className="pt-32 pb-20 flex-1 w-full">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-12 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-label uppercase tracking-[0.2em] text-secondary text-xs mb-4 block">Hỗ trợ khách hàng</span>
            <h1 className="font-headline text-5xl md:text-7xl text-primary leading-tight mb-6 tracking-tight">Chính sách &amp; Hướng dẫn</h1>
            <p className="text-lg text-secondary max-w-md leading-relaxed">Tại Floraison, chúng tôi trân trọng từng trải nghiệm khứu giác của bạn. Khám phá các quy trình minh bạch để sở hữu những tác phẩm hương thơm tinh tế nhất.</p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-surface-container-high overflow-hidden">
              <img alt="Elegant perfume bottle on marble" className="w-full h-full object-cover" data-alt="A luxury perfume bottle placed on a white marble surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIdMHVu7uY5-NBqcYXi6A2Zso7eDyG0w71BEtFkZhXNbrkDgfAMwjNZlriO7pTPDYAbpyg9nyODFTV1u2bSAeKGtFpfcczZxw936tnERkZuhVOLMa1GxlSIiCntl-1MiL0bc-BGiwf7_FDOk9RrndfR3F3Z8jPTUsx7TUWfklwm7TWTKvIGgtEyOyhoxCx4JwnOmhXh3Ukz1ZCf27aMb80OowSiY5XUhfBX9rYXLecAmy5Vr6UAvOSDB-Kih5k2zruCkXU9Iu28A"/>
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-64 bg-surface-container-low p-2 hidden md:block">
              <img alt="Detail of luxury packaging" className="w-full h-full object-cover" data-alt="Close up of a luxury paper bag and ribbon" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBxMwYjp2bPjm86pl71UCP3NeyYQFYnV14WVrWwIRKTSb64kfrU4qyC3WQyjqW9x0ZcrB_r9k7VMXJ6IRRu1zbTU7pv5DK-CfO-MlnoziyE1i4sHlyN4gBNCbNNK_HXl5Wxma766Q3nVI6uXFaM1QrOs7dnuePxhHRtkFb-fUNqe8MNqSfbGMvXOjSsTGcs9p4h-JT4H_RwBdSQO5qJ8prUDG6V3lb1tSZmB2zSD3UQgHc-tT4QSysua9Mw9pYCUZ1ezV7WN5RCA"/>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Anchors */}
      <div className="bg-surface-container-low sticky top-[88px] z-40 mb-20 border-y border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-12 py-4 flex flex-wrap gap-8 justify-center overflow-x-auto whitespace-nowrap custom-scrollbar">
          <a className="text-xs uppercase tracking-widest font-bold text-primary hover:text-primary-container transition-colors font-label" href="#quy-trinh">Quy trình mua hàng</a>
          <a className="text-xs uppercase tracking-widest font-bold text-primary hover:text-primary-container transition-colors font-label" href="#van-chuyen">Vận chuyển &amp; Giao hàng</a>
          <a className="text-xs uppercase tracking-widest font-bold text-primary hover:text-primary-container transition-colors font-label" href="#doi-tra">Chính sách đổi trả</a>
          <a className="text-xs uppercase tracking-widest font-bold text-primary hover:text-primary-container transition-colors font-label" href="#faq">Câu hỏi thường gặp</a>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-5xl mx-auto px-12 space-y-32">
        {/* Process Section */}
        <section className="scroll-mt-32" id="quy-trinh">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="w-full md:w-1/3">
              <h2 className="font-headline text-3xl text-primary sticky top-48">Quy trình mua hàng</h2>
            </div>
            <div className="w-full md:w-2/3 space-y-12">
              <div className="flex gap-8">
                <span className="font-headline text-4xl text-outline-variant/40">01</span>
                <div>
                  <h3 className="font-bold text-lg mb-2 font-headline">Lựa chọn mùi hương</h3>
                  <p className="text-secondary leading-relaxed font-body">Khám phá bộ sưu tập qua các tầng hương (Notes). Chúng tôi khuyến khích bạn sử dụng bộ Discovery Set để trải nghiệm thực tế trước khi quyết định sở hữu full-size.</p>
                </div>
              </div>
              <div className="flex gap-8">
                <span className="font-headline text-4xl text-outline-variant/40">02</span>
                <div>
                  <h3 className="font-bold text-lg mb-2 font-headline">Đặt hàng &amp; Thanh toán</h3>
                  <p className="text-secondary leading-relaxed font-body">Điền thông tin và lựa chọn phương thức thanh toán bảo mật. Floraison chấp nhận thẻ quốc tế, chuyển khoản và COD cho các đơn hàng nội thành.</p>
                </div>
              </div>
              <div className="flex gap-8">
                <span className="font-headline text-4xl text-outline-variant/40">03</span>
                <div>
                  <h3 className="font-bold text-lg mb-2 font-headline">Xác nhận &amp; Đóng gói</h3>
                  <p className="text-secondary leading-relaxed font-body">Mỗi sản phẩm đều được kiểm tra nghiêm ngặt và đóng gói thủ công trong bao bì tinh xảo của Floraison để đảm bảo an toàn tuyệt đối khi vận chuyển.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shipping Section */}
        <section className="scroll-mt-32 bg-surface-container-low -mx-12 px-12 py-20" id="van-chuyen">
          <div className="flex flex-col md:flex-row gap-16 items-start max-w-5xl mx-auto">
            <div className="w-full md:w-1/3">
              <h2 className="font-headline text-3xl text-primary sticky top-48">Vận chuyển &amp; Giao hàng</h2>
            </div>
            <div className="w-full md:w-2/3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="p-8 border border-outline-variant/20 bg-surface">
                  <h3 className="font-bold text-sm uppercase tracking-widest mb-4 font-label">Nội thành Hà Nội &amp; HCM</h3>
                  <p className="text-2xl font-headline text-primary mb-2">24 - 48 Giờ</p>
                  <p className="text-secondary text-sm italic font-body">Giao hàng tiêu chuẩn</p>
                </div>
                <div className="p-8 border border-outline-variant/20 bg-surface">
                  <h3 className="font-bold text-sm uppercase tracking-widest mb-4 font-label">Các tỉnh thành khác</h3>
                  <p className="text-2xl font-headline text-primary mb-2">3 - 5 Ngày</p>
                  <p className="text-secondary text-sm italic font-body">Tùy vào khu vực địa lý</p>
                </div>
              </div>
              <div className="mt-12 text-secondary leading-relaxed space-y-6 font-body">
                <p>Chúng tôi hợp tác với các đơn vị vận chuyển cao cấp để đảm bảo chai nước hoa của bạn không bị ảnh hưởng bởi nhiệt độ và va đập trong suốt hành trình.</p>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Miễn phí vận chuyển cho đơn hàng trên 2,000,000 VNĐ.</li>
                  <li>Phí giao hàng đồng giá 30,000 VNĐ cho đơn hàng dưới mức ưu đãi.</li>
                  <li>Mọi đơn hàng đều có mã vận đơn theo dõi trực tuyến theo thời gian thực.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Returns Section */}
        <section className="scroll-mt-32 max-w-5xl mx-auto" id="doi-tra">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="w-full md:w-1/3">
              <h2 className="font-headline text-3xl text-primary sticky top-48">Chính sách đổi trả</h2>
            </div>
            <div className="w-full md:w-2/3">
              <div className="prose prose-stone max-w-none text-secondary font-body">
                <p className="mb-6 leading-relaxed">Vì tính chất đặc thù của sản phẩm nước hoa, Floraison áp dụng chính sách đổi trả nghiêm ngặt để bảo vệ quyền lợi và sức khỏe của khách hàng.</p>
                
                <h4 className="font-bold text-on-background mt-8 mb-4 font-headline text-xl">Điều kiện đổi trả</h4>
                <p className="mb-4 italic text-sm">Chỉ áp dụng trong vòng 07 ngày kể từ ngày nhận hàng:</p>
                
                <ul className="list-disc pl-5 space-y-3 mb-8">
                  <li>Sản phẩm bị lỗi do nhà sản xuất (vòi xịt hỏng, rò rỉ, nứt vỡ).</li>
                  <li>Sản phẩm giao không đúng mùi hương, dung tích khách đã đặt.</li>
                  <li>Sản phẩm phải còn nguyên seal nylon, hộp không móp méo (trừ trường hợp hư hỏng do vận chuyển).</li>
                </ul>
                
                <div className="bg-primary/5 p-6 border-l-4 border-primary">
                  <p className="text-primary font-medium text-sm">Lưu ý: Chúng tôi không chấp nhận đổi trả với lý do "Không thích mùi hương" sau khi đã mở seal. Hãy cân nhắc sử dụng Sample trước khi mua chai lớn.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="scroll-mt-32 border-t border-outline-variant/10 pt-32 max-w-5xl mx-auto" id="faq">
          <h2 className="font-headline text-4xl text-center text-primary mb-16">Câu hỏi thường gặp</h2>
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="group border-b border-outline-variant/10 pb-6">
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex justify-between items-center text-left"
                >
                  <span className={`font-bold text-lg font-headline transition-colors duration-300 ${openIndex === index ? "text-primary" : "text-on-background hover:text-primary"}`}>
                    {faq.question}
                  </span>
                  <span 
                    className={`material-symbols-outlined text-primary transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}
                    data-icon="add"
                  >add</span>
                </button>
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}
                >
                  <p className="text-secondary leading-relaxed font-body">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
