import React from 'react';

export default function AdminProductManagementPage() {
  return (
    <div className="flex flex-col flex-1">
      {/* TopAppBar Header */}
      <header className="sticky top-0 z-30 custom-glass px-12 py-6 flex justify-between items-center bg-surface-bright/70 backdrop-blur-xl">
        <div>
          <h2 className="font-headline text-2xl text-primary tracking-tight">Product Management</h2>
          <p className="text-secondary text-xs mt-1">Manage your luxury fragrance catalog and availability.</p>
        </div>
        <div className="flex items-center gap-8">
          <div className="relative flex items-center bg-surface-container px-4 py-2 rounded-lg group">
            <span className="material-symbols-outlined text-secondary text-lg" data-icon="search">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm w-48 font-body placeholder:text-secondary/50 outline-none" placeholder="Search catalog..." type="text"/>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-secondary hover:text-primary transition-colors">
              <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-outline-variant/30 pl-6">
              <div className="text-right">
                <p className="text-[11px] font-bold tracking-tighter text-on-surface uppercase font-body">Velvet Bloom</p>
                <p className="text-[10px] text-secondary font-body">Head Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center overflow-hidden">
                <img className="w-full h-full object-cover" data-alt="Admin profile portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDixU_XE5ehRJZGSMBAfJHxl_0FquZhIMF0FzV2pgbjXYVIEABhaFV__E9q-f7ZaU7_qL-oanLuWH64FlqsDlIOWx6goedskM1JsGRouuUPvHbxWxniAr7ikt4iRl0KdSSl7psQEArEp2BEWa1pHMQPFqqWQpTfnsUbTqBIcff8A25wKTb0R0dJmFu4K955XgRldU8Pq-F28HpBXyvI0jVedDXBp-BCYZ8vk6Sj9bjLfFu6AgQb9mQlmXDFZAfoVpyQTjZBBEolzA"/>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Product Table Area */}
      <section className="px-12 py-10 flex-1 relative">
        {/* Filter Actions Bar */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-surface text-secondary border border-outline-variant/30 text-[11px] tracking-widest uppercase hover:bg-surface-container-low transition-colors font-label">Filter: All Brands</button>
            <button className="px-6 py-2 bg-surface text-secondary border border-outline-variant/30 text-[11px] tracking-widest uppercase hover:bg-surface-container-low transition-colors font-label">Sort: Newest First</button>
          </div>
          <p className="text-secondary text-xs italic font-headline">Showing 48 exquisite formulations</p>
        </div>

        {/* Custom Editorial Table */}
        <div className="bg-surface border border-outline-variant/10 overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/20">
                <th className="px-8 py-5 text-left font-label text-[10px] tracking-[0.2em] uppercase text-secondary font-semibold">Product Name</th>
                <th className="px-8 py-5 text-left font-label text-[10px] tracking-[0.2em] uppercase text-secondary font-semibold">Brand</th>
                <th className="px-8 py-5 text-left font-label text-[10px] tracking-[0.2em] uppercase text-secondary font-semibold">Price</th>
                <th className="px-8 py-5 text-left font-label text-[10px] tracking-[0.2em] uppercase text-secondary font-semibold">Status</th>
                <th className="px-8 py-5 text-right font-label text-[10px] tracking-[0.2em] uppercase text-secondary font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {/* Row 1 */}
              <tr className="hover:bg-surface-container-low/50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-16 bg-surface-container-high flex-shrink-0 relative overflow-hidden">
                      <img className="w-full h-full object-cover" data-alt="Luxury gold perfume bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiBIxjJbUuNSckUlEQuayW_YUjz5eH8xn1_mTxCVTx1eeWVc408LoACTRtGqmh5sKKz02j_Y3Zit7wAvHQfVYNrbLPjt5dMgtc5S0DN0k9F5QufeEf5GPeQ3goHfN1IacoVCkay3UHGLpDYz3HDyi-RU3RvE4KYmCC0ZgQw-kBdwbjTExbjR1prWI-bJSyTRkGuYGHHMgF_QdbNWpSQDauHAyZM_H7kjrXLgvjd2Q-dBkitFf3T2SWApLYtHLLhtdrTjUzweDzvw"/>
                      <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div>
                      <p className="font-headline text-lg text-primary leading-tight">L'Éclat d'Ambre</p>
                      <p className="text-[10px] uppercase tracking-widest text-secondary mt-1 font-label">Eau de Parfum • 100ml</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-sm font-medium text-on-surface">Floraison Signature</span>
                </td>
                <td className="px-8 py-6">
                  <span className="font-headline text-md text-primary">$185.00</span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                    <span className="text-[11px] uppercase tracking-widest font-bold text-on-surface font-label">Visible</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-4">
                    <button className="text-secondary hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl" data-icon="edit">edit</span>
                    </button>
                    <button className="text-secondary hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-xl" data-icon="delete">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
              
              {/* Row 2 */}
              <tr className="hover:bg-surface-container-low/50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-16 bg-surface-container-high flex-shrink-0 relative overflow-hidden">
                      <img className="w-full h-full object-cover" data-alt="Minimalist glass perfume bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBETxNn98Q--8CHfpmGZp-A_EfHJkjux2U5M8oK6zgIwGd0y0EVYLxN2yxclVx_Mm_VpquZ-7e_czVo8jucqA0OrgJP1l4E0wPDY6ZNmE5OVsP4PF5d2vqFvJCZTJ2BB5F74ZASCzP6xgNq_sJWBd4pd_VTdhyfRKGBLOfr65mXYDD0nRDwPPElQkKo5PlzC-VktE0TNdnslt5PHTqpPwq9mMC4JxBcAOF0x-BoCarH7hGcaQL1WBOWMsT5AxyhOAV4UtG5YlrFqw"/>
                      <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div>
                      <p className="font-headline text-lg text-primary leading-tight">Midnight Velvet</p>
                      <p className="text-[10px] uppercase tracking-widest text-secondary mt-1 font-label">Extrait de Parfum • 50ml</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-sm font-medium text-on-surface">Nocturne Collection</span>
                </td>
                <td className="px-8 py-6">
                  <span className="font-headline text-md text-primary">$210.00</span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                    <span className="text-[11px] uppercase tracking-widest font-bold text-on-surface font-label">Visible</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-4">
                    <button className="text-secondary hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl" data-icon="edit">edit</span>
                    </button>
                    <button className="text-secondary hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-xl" data-icon="delete">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
              
              {/* Row 3 */}
              <tr className="hover:bg-surface-container-low/50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-16 bg-surface-container-high flex-shrink-0 relative overflow-hidden">
                      <img className="w-full h-full object-cover" data-alt="Clear fragrance bottle on pink background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2kxb1uDkeUeMfpuETQvXckjIEOcIfiQlGtS6Ua38uBu-AYECW3sRdBG13QN3GgNQ7rZs0u0gtZxmdUvmuFVDMPwwDoPrCKjrKAypDQjvk-9qLhYiny87wbP05eEBUQcBElvojYGPfi6rwg45Ks0m402jkVN30L1fXCXAeOw6mgJwvaauZMUqu7puN_YGPrjV_3rKTtKdBdetU-cXn9_Lq79U9YIR0eWg3fnqzNQXEPCSqTUtRU6TEUnVoNEl_qDk4N8GuSCcqFA"/>
                      <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div>
                      <p className="font-headline text-lg text-primary leading-tight">Rose Suede</p>
                      <p className="text-[10px] uppercase tracking-widest text-secondary mt-1 font-label">Eau de Cologne • 100ml</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-sm font-medium text-on-surface">Heritage Line</span>
                </td>
                <td className="px-8 py-6">
                  <span className="font-headline text-md text-primary">$145.00</span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                    <span className="text-[11px] uppercase tracking-widest font-bold text-secondary font-label">Hidden</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-4">
                    <button className="text-secondary hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl" data-icon="edit">edit</span>
                    </button>
                    <button className="text-secondary hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-xl" data-icon="delete">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
              
              {/* Row 4 */}
              <tr className="hover:bg-surface-container-low/50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-16 bg-surface-container-high flex-shrink-0 relative overflow-hidden">
                      <img className="w-full h-full object-cover" data-alt="Vintage style perfume atomiser" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-eYRmcNmwyfl3vZhsc_lM6KPBuGLlQ9xuZGXhQB4DXT2ROsQXainippdx1vIyQHq8qB2Y5lBcI-kuyqomAbNXkhH_ePcRF-U4fJ31NYb3mIQa4Eo4le1njsRf_SetnixZohfP7AENDLnSQVJPFYZFDhaFaXDRh__41vkImfD8apQ4R47_TRGIsEsnMclwQhCeVK5c7ZGvSEY4ZXgvw9eHaLLmmX6gi-rI23OV3TjkeMZUmwlDrooUUU-NrZkM0gSD10x1yZ4JHQ"/>
                      <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div>
                      <p className="font-headline text-lg text-primary leading-tight">Oud &amp; Silk</p>
                      <p className="text-[10px] uppercase tracking-widest text-secondary mt-1 font-label">Limited Edition • 30ml</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className="text-sm font-medium text-on-surface">Private Vault</span>
                </td>
                <td className="px-8 py-6">
                  <span className="font-headline text-md text-primary">$350.00</span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                    <span className="text-[11px] uppercase tracking-widest font-bold text-on-surface font-label">Visible</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-4">
                    <button className="text-secondary hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl" data-icon="edit">edit</span>
                    </button>
                    <button className="text-secondary hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-xl" data-icon="delete">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* Footer Pagination */}
        <footer className="mt-8 flex justify-between items-center text-[10px] tracking-widest uppercase text-secondary font-label">
          <p>© 2024 Floraison Perfumery. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 hover:text-primary transition-colors disabled:opacity-30">
              <span className="material-symbols-outlined text-sm" data-icon="chevron_left">chevron_left</span> Previous
            </button>
            <div className="flex gap-4">
              <span className="text-primary font-bold underline underline-offset-4">1</span>
              <span className="hover:text-primary cursor-pointer">2</span>
              <span className="hover:text-primary cursor-pointer">3</span>
            </div>
            <button className="flex items-center gap-2 hover:text-primary transition-colors">
              Next <span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
            </button>
          </div>
        </footer>

        {/* FAB for Quick Product Addition */}
        <button className="fixed bottom-10 right-10 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50">
          <span className="material-symbols-outlined text-2xl" data-icon="add">add</span>
        </button>
      </section>
    </div>
  );
}
