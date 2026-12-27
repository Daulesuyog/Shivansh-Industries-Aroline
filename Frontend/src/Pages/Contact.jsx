import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <>
      <h2>Contact Us</h2>
      <p>Send us your requirement and our team will contact you.</p>
      <div className="card p-3 mb-3 bg-light-blue">
        <p><strong>Phone:</strong> <a href="tel:+918999289345">+91 89992 89345</a></p>
        <p><strong>Email:</strong> <a href="mailto:arolinene2807@gmail.com">arolinene2807@gmail.com</a></p>
        <p className="mb-0"><strong>Address:</strong> Shivansh Industries, Newasa Bk</p>
      </div>
      <Link className="btn btn-primary" to="/order">Send enquiry</Link>
    </>
  );
}