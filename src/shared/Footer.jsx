import React from "react";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer
      className={`text-center text-lg-start text-white ${styles.footerBg}`}
    >
      {/* Top Section */}
      <section className="d-flex justify-content-center justify-content-lg-between p-4 border-bottom border-secondary">
        <div className="me-5 d-none d-lg-block">
          <span>🌐 Get connected with us on social networks:</span>
        </div>

        <div>
          <a href="#" className={`${styles.socialIcon} me-3`}>
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className={`${styles.socialIcon} me-3`}>
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className={`${styles.socialIcon} me-3`}>
            <i className="fab fa-google"></i>
          </a>
          <a href="#" className={`${styles.socialIcon} me-3`}>
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" className={`${styles.socialIcon} me-3`}>
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="#" className={`${styles.socialIcon}`}>
            <i className="fab fa-github"></i>
          </a>
        </div>
      </section>

      {/* Links Section */}
      <section className="">
        <div className="container text-center text-md-start mt-5">
          <div className="row mt-3">
            {/* Company Info */}
            <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
              <h6 className="fw-bold mb-4">
                <i className="fas fa-gem me-3"></i> VisionHome
              </h6>
              <p>
                Building responsive and modern web applications with MERN & MEVN
                stacks. We value performance, design, and user experience.
              </p>
            </div>

            {/* Products */}
            <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="fw-bold mb-4">Products</h6>
              <p>
                <a href="#!" className={styles.footerLink}>
                  Angular
                </a>
              </p>
              <p>
                <a href="#!" className={styles.footerLink}>
                  React
                </a>
              </p>
              <p>
                <a href="#!" className={styles.footerLink}>
                  Vue
                </a>
              </p>
              <p>
                <a href="#!" className={styles.footerLink}>
                  Laravel
                </a>
              </p>
            </div>

            {/* Useful Links */}
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="fw-bold mb-4">Useful Links</h6>
              <p>
                <a href="#!" className={styles.footerLink}>
                  Pricing
                </a>
              </p>
              <p>
                <a href="#!" className={styles.footerLink}>
                  Settings
                </a>
              </p>
              <p>
                <a href="#!" className={styles.footerLink}>
                  Orders
                </a>
              </p>
              <p>
                <a href="#!" className={styles.footerLink}>
                  Help
                </a>
              </p>
            </div>

            {/* Contact */}
            <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
              <h6 className="fw-bold mb-4">Contact</h6>
              <p>
                <i className="fas fa-home me-2"></i> New York, NY 10012, US
              </p>
              <p>
                <i className="fas fa-envelope me-2"></i> info@example.com
              </p>
              <p>
                <i className="fas fa-phone me-2"></i> + 01 234 567 88
              </p>
              <p>
                <i className="fas fa-print me-2"></i> + 01 234 567 89
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <div className="text-center p-3 border-top border-secondary">
        © {new Date().getFullYear()} <b>VisionHome</b> | All Rights Reserved
      </div>
    </footer>
  );
}
