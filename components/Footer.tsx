export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerInner">
        <div className="footerTop">
          <div className="footerBrand">TDK.</div>

          <div className="footerCols">
            <div className="footerCol">
              <span className="footerLabel">Studio</span>
              <a href="#">About</a>
              <a href="#">Projects</a>
              <a href="#">Team</a>
            </div>

            <div className="footerCol">
              <span className="footerLabel">Connect</span>
              <a href="#">Join</a>
              <a href="#">Contact</a>
              <a href="#">Instagram</a>
            </div>

            <div className="footerCol">
              <span className="footerLabel">Location</span>
              <p>Stanford University</p>
              <p>California</p>
            </div>
          </div>
        </div>

        <div className="footerBottom">
          <span>© {new Date().getFullYear()} The Design Kids</span>
        </div>
      </div>
    </footer>
  );
}
