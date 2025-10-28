import React, { useState } from 'react';
import { postContact } from '../api';

export default function Contact(){
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await postContact(form);
      if (res.success) {
        setStatus('sent');
        setForm({ name:'',email:'',message:'' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <div className="container" id="contact">
      <div className="card">
        <div className="section-title">Contact</div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} required />
          <textarea name="message" placeholder="Message" rows="6" value={form.message} onChange={handleChange} required />
          <button className="btn" type="submit">Send</button>
          {status === 'sending' && <p>Sending…</p>}
          {status === 'sent' && <p>Thanks — message sent!</p>}
          {status === 'error' && <p>Oops — something went wrong.</p>}
        </form>
      </div>
    </div>
  )
}
