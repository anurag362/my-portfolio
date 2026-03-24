import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Software Engineer</h4>
                <h5>Tech Solutions Inc. - Noida</h5>
              </div>
              <h3>Present</h3>
            </div>
            <p>
              Led the development of scalable web applications using React.js, Vite, and Tailwind CSS, resulting in a significant improvement in page load times. Implemented interactive 3D elements and complex animations with Three.js and GSAP.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Innovate Apps Pvt. Ltd. - Bengaluru</h5>
              </div>
              <h3>20XX</h3>
            </div>
            <p>
              Developed and maintained mobile applications for Android using Kotlin and Java, improving app performance. Contributed to a cross-platform mobile application using Flutter (Dart).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior Developer</h4>
                <h5>WebCrafters Studio - Lucknow</h5>
              </div>
              <h3>20XX</h3>
            </div>
            <p>
              Assisted in the development of front-end web interfaces using HTML, CSS, and JavaScript. Gained foundational experience in React.js and contributed to minor feature implementations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
