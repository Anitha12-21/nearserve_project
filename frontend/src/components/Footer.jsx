export default function Footer() {
  return (
    <footer className="footer-ns">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h4 className="text-white fw-bold">
              Near<span className="gradient-text">Serve</span>
            </h4>
            <p className="mt-2">
              Book trusted local professionals for every home service — fast,
              simple, and reliable.
            </p>
          </div>
          <div className="col-md-4">
            <h6 className="text-white fw-semibold mb-3">For Customers</h6>
            <p><a href="/customer/register">Create an account</a></p>
            <p><a href="/customer/login">Login</a></p>
            <p><a href="/#categories">Browse categories</a></p>
          </div>
          <div className="col-md-4">
            <h6 className="text-white fw-semibold mb-3">For Providers</h6>
            <p><a href="/provider/register">Join as a provider</a></p>
            <p><a href="/provider/login">Provider login</a></p>
            <p><a href="/admin/login">Admin login</a></p>
          </div>
        </div>
        <hr className="border-secondary mt-4" />
        <p className="text-center mb-0 small">
          © {new Date().getFullYear()} NearServe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
