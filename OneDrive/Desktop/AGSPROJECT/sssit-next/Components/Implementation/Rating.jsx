export default function Rating() {
  return (
    <>
      <section className="rating-strip py-3 bg-light">
        <div className="container">
          <div className="rating-wrapper">

            {/* Google */}
            <div className="rating-item">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
                alt="Google Reviews"
                className="rating-logo"
              />
              <span className="rating-text">
                5.0 <span className="star">★</span>
              </span>
            </div>

            <div className="divider"></div>

            {/* Facebook */}
            <div className="rating-item">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
                alt="Facebook Reviews"
                className="rating-logo"
              />
              <span className="rating-text">
                5.0 <span className="star">★</span>
              </span>
            </div>

            <div className="divider"></div>

            {/* Justdial */}
            <div className="rating-item">
              <img
                src="https://cdn.pnggallery.com/wp-content/uploads/justdial-jd-logo.png"
                alt="Justdial Reviews"
                className="rating-logo"
              />
              <span className="rating-text">
                4.6 <span className="star">★</span>
              </span>
            </div>

          </div>
        </div>
      </section>

      <style jsx>{`
        .rating-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: nowrap;
          gap: 30px;
          overflow-x: auto;
          white-space: nowrap;
        }

        .rating-item {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .rating-logo {
          height: 28px;
          width: auto;
        }

        .rating-text {
          font-weight: bold;
          font-size: 16px;
        }

        .divider {
          width: 1px;
          height: 24px;
          background-color: #ddd;
          flex-shrink: 0;
        }

        /* ⭐ STAR ANIMATION */
        .star {
          color: #ffc107;
          font-size: 16px;
          display: inline-block;
          animation: glow 1.5s infinite ease-in-out;
        }

        @keyframes glow {
          0% {
            transform: scale(1);
            text-shadow: 0 0 5px #ffc107;
          }
          50% {
            transform: scale(1.2);
            text-shadow: 0 0 15px #ffc107;
          }
          100% {
            transform: scale(1);
            text-shadow: 0 0 5px #ffc107;
          }
        }

        /* Mobile */
        @media (max-width: 576px) {
          .rating-wrapper {
            gap: 15px;
          }

          .rating-logo {
            height: 18px;
          }

          .rating-text {
            font-size: 14px;
          }

          .divider {
            height: 18px;
          }

          .star {
            font-size: 14px;
          }
        }

        /* Hide Scrollbar */
        .rating-wrapper::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}