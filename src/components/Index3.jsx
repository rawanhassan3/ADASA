import React from 'react'

export default function Index3() {
  return (
    <section className="index3-section" dir="rtl">
      <div className="container text-center">

        {/* Small badge */}
        <div className="index3-badge mb-4">
          • • من نحن
        </div>

        {/* Title */}
        <h2 className="index3-title mb-4">
          مهمتنا هي <span>الإعلام والإلهام</span>
        </h2>

        {/* Description */}
        <p className="index3-desc mx-auto mb-5">
          مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
          ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة
          ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
        </p>

        {/* Stats */}
        <div className="row g-4 justify-content-center">

          <div className="col-md-6 col-lg-3">
            <div className="index3-card">
              <i className="fa-solid fa-book"></i>
              <h3>15+</h3>
              <p>تصنيف</p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="index3-card">
              <i className="fa-solid fa-pen-nib"></i>
              <h3>50+</h3>
              <p>كاتب خبير</p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="index3-card">
              <i className="fa-regular fa-newspaper"></i>
              <h3>500+</h3>
              <p>مقالة منشورة</p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="index3-card">
              <i className="fa-solid fa-users"></i>
              <h3>2+ مليون</h3>
              <p>قارئ شهرياً</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
