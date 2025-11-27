// src/components/EnquiryForm.jsx
/*import React, { useState } from 'react';
import '../styles/EnquiryForm.css';

const API_URL = "http://localhost:8080/api/enquiry"; // local backend

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    company: '',
    interest: '',
    location: '',
    message: '',
    communications: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null); // { success: bool, message: string }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const buildBackendPayload = (data) => {
    // backend expects: name, email, phone, message
    // We'll include company/interest/location at top of message so we don't lose info
    const extra = [];
    if (data.company) extra.push(`Company: ${data.company}`);
    if (data.interest) extra.push(`Interest: ${data.interest}`);
    if (data.location) extra.push(`Location: ${data.location}`);
    if (data.communications) extra.push(`Wants communications: yes`);

    const composedMessage = [ ...extra, '', data.message || '' ].filter(Boolean).join('\n');

    return {
      name: data.name,
      email: data.email,
      phone: data.phoneNumber,
      message: composedMessage,
    };
  };

  const validate = () => {
    if (!formData.name.trim()) return 'Please enter your name';
    if (!formData.email.trim()) return 'Please enter your email';
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) return 'Please enter a valid email';
    if (!formData.phoneNumber.trim()) return 'Please enter a phone number';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);

    const validationError = validate();
    if (validationError) {
      setResult({ success: false, message: validationError });
      return;
    }

    const payload = buildBackendPayload(formData);
    setSubmitting(true);

    try {
      const resp = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!resp.ok) {
        const body = await resp.text().catch(() => null);
        throw new Error(body || `Server returned ${resp.status}`);
      }

      const json = await resp.json().catch(() => null);
      setResult({ success: true, message: (json && json.message) ? json.message : 'Enquiry received' });

      // reset form lightly
      setFormData({
        name: '',
        phoneNumber: '',
        email: '',
        company: '',
        interest: '',
        location: '',
        message: '',
        communications: false,
      });
    } catch (err) {
      console.error('Submit error:', err);
      setResult({ success: false, message: err.message || 'Network or server error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquiry" className="enquiry-section">
      <div className="enquiry-container">
        <h2 className="form-title">Get in Touch</h2>

        {result && (
          <div className={`result ${result.success ? 'success' : 'error'}`} role="alert">
            {result.message}
          </div>
        )}

        <form className="enquiry-form" onSubmit={handleSubmit} autoComplete="off">
          <div className="form-group">
            <label htmlFor="name">Name*</label>
            <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number*</label>
            <input id="phoneNumber" type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Business Email*</label>
            <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input id="company" type="text" name="company" value={formData.company} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="interest">Your Interest</label>
            <select id="interest" name="interest" value={formData.interest} onChange={handleChange}>
              <option value="">-- Select an option --</option>
              <option value="warehousing">Warehousing</option>
              <option value="logistics">Logistics</option>
              <option value="supply">Supply Chain Optimization</option>
              <option value="others">Others</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input id="location" type="text" name="location" value={formData.location} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} />
          </div>

          <div className="checkbox-group">
            <input id="communications" type="checkbox" name="communications" checked={formData.communications} onChange={handleChange} />
            <label htmlFor="communications">I would like to receive all PMJ Solutions communications</label>
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Enquiry'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default EnquiryForm;
*/