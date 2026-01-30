import React from "react";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <section className="landing-hero-area d-flex align-items-center">
      <div className="container">

        
        <div className="row justify-content-center text-center" dir="rtl">
          <div className="col-lg-9">

            <span className="hero-badge mb-3 d-inline-block">
              مرحباً بك في عدسة ● ●
            </span>

            <h1 className="hero-main-heading fw-bold mb-3">
              اكتشف <span>فن</span> التصوير الفوتوغرافي
            </h1>

            <p className="hero-description-text mb-4">
              انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير
            </p>

            <div className="d-flex justify-content-center gap-3 mb-5 flex-wrap">
              <Link to="/blogs" className="bg-orange">
                استكشف المقالات ←
              </Link>
              <Link to="/about" className="bg-orange">
                اعرف المزيد
              </Link>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="row justify-content-center g-4 mx-auto hero-stats">

          <div className="col-6 col-md-3">
            <div className="hero-stat-box text-center">
              <i className="fa-solid fa-pen-nib"></i>
              <h3>6</h3>
              <p>كاتب</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="hero-stat-box text-center">
              <i className="fa-solid fa-folder-open"></i>
              <h3>4</h3>
              <p>تصنيفات</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="hero-stat-box text-center">
              <i className="fa-solid fa-users"></i>
              <h3>+10 ألف</h3>
              <p>قارئ</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="hero-stat-box text-center">
              <i className="fa-solid fa-newspaper"></i>
              <h3>50+</h3>
              <p>مقالة</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
