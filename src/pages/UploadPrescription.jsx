import { useState } from 'react';
import './UploadPrescription.css';

// Your pharmacy WhatsApp number - format: country code + number (no + or spaces)
const PHARMACY_WHATSAPP = '923332808876'; // 0333-2808876
const PHARMACY_ADDRESS = 'D-52, Rizvia Society, Nazimabad No.1, Karachi, Pakistan';
const GOOGLE_MAPS_LINK = 'https://maps.google.com/?q=D-52,+Rizvia+Society,+Nazimabad+No.1,+Karachi,+Pakistan';

function UploadPrescription() {
    const [uploadedFile, setUploadedFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        name: '',
        whatsapp_number: '',
        address: '',
        message: ''
    });

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelection(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFileSelection(e.target.files[0]);
        }
    };

    const handleFileSelection = (file) => {
        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
        if (!allowedTypes.includes(file.type)) {
            setErrors({ ...errors, file: 'Invalid file type. Please upload JPG, PNG, or PDF' });
            return;
        }

        // Validate file size (5MB max)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            setErrors({ ...errors, file: 'File too large. Maximum size is 5MB' });
            return;
        }

        // Create image preview for images
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setImagePreview(null);
        }

        setUploadedFile(file);
        const newErrors = { ...errors };
        delete newErrors.file;
        setErrors(newErrors);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        if (errors[name]) {
            const newErrors = { ...errors };
            delete newErrors[name];
            setErrors(newErrors);
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!uploadedFile) {
            newErrors.file = 'Please upload a prescription';
        }

        if (!formData.name || formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.whatsapp_number) {
            newErrors.whatsapp_number = 'WhatsApp number is required';
        } else {
            const cleaned = formData.whatsapp_number.replace(/[^\d+]/g, '');
            if (!/^\+?\d{10,15}$/.test(cleaned)) {
                newErrors.whatsapp_number = 'Invalid WhatsApp number format';
            }
        }

        if (!formData.address || formData.address.trim().length < 10) {
            newErrors.address = 'Address must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        // Show loading state
        const submitButton = e.target.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = '⏳ Uploading prescription...';

        try {
            let prescriptionUrl = '';

            // Upload prescription to our backend server
            if (uploadedFile) {
                const uploadFormData = new FormData();
                uploadFormData.append('prescription', uploadedFile);

                const response = await fetch('http://localhost:3000/api/upload-prescription', {
                    method: 'POST',
                    body: uploadFormData
                });

                if (response.ok) {
                    const data = await response.json();
                    prescriptionUrl = data.fileUrl;
                } else {
                    console.error('Backend upload failed:', response.statusText);
                    // Optionally, handle backend specific errors
                }
            }

            // Create WhatsApp message with prescription link
            const message = `🏥 *NEW PHARMACY ORDER*

📋 *Customer Information:*
Name: ${formData.name}
WhatsApp: ${formData.whatsapp_number}
Address: ${formData.address}

💬 *Message:* ${formData.message || 'None'}

📄 *Prescription:*
${prescriptionUrl ? `Click to view: ${prescriptionUrl}` : `File: ${uploadedFile.name} - Upload failed, customer will send separately`}

📍 *Pharmacy Location:*
${GOOGLE_MAPS_LINK}`;

            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);

            // Open WhatsApp with pre-filled message
            const whatsappUrl = `https://wa.me/${PHARMACY_WHATSAPP}?text=${encodedMessage}`;

            // Open in new tab
            window.open(whatsappUrl, '_blank');

            // Reset button
            submitButton.disabled = false;
            submitButton.innerHTML = originalText;

            // Show success message
            if (prescriptionUrl) {
                alert('✅ Success! WhatsApp opened with prescription link included.');
            } else {
                alert('⚠️ WhatsApp opened but prescription upload failed. Please send the image manually.');
            }
        } catch (error) {
            console.error('Error uploading prescription:', error);

            // Fallback: Open WhatsApp without prescription link
            const message = `🏥 *NEW PHARMACY ORDER*

📋 *Customer Information:*
Name: ${formData.name}
WhatsApp: ${formData.whatsapp_number}
Address: ${formData.address}

💬 *Message:* ${formData.message || 'None'}

📄 *Prescription:* ${uploadedFile.name} (${(uploadedFile.size / 1024).toFixed(2)} KB)

_Note: Customer will send prescription image separately_

📍 *Pharmacy Location:*
${GOOGLE_MAPS_LINK}`;

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${PHARMACY_WHATSAPP}?text=${encodedMessage}`;
            window.open(whatsappUrl, '_blank');

            // Reset button
            submitButton.disabled = false;
            submitButton.innerHTML = originalText;

            alert('⚠️ Upload failed. WhatsApp opened - please send prescription image manually.');
        }
    };

    return (
        <div className="upload-page">
            <div className="upload-header">
                <div className="container">
                    <h1>Upload Prescription</h1>
                    <p>Upload your prescription and we'll process your order quickly and securely</p>
                </div>
            </div>

            <div className="container">
                <div className="upload-content">
                    {/* Instructions */}
                    <div className="upload-instructions card">
                        <h3>📋 How it Works</h3>
                        <ol>
                            <li>Upload a clear photo or scan of your prescription</li>
                            <li>Fill in your contact and delivery details</li>
                            <li>Click "Send Order via WhatsApp"</li>
                            <li>WhatsApp will open with your order details pre-filled</li>
                            <li><strong>Click "Send" to send the order details</strong></li>
                            <li><strong>Then click 📎 (attachment) in WhatsApp and send your prescription image</strong></li>
                            <li>Our pharmacist will review and contact you</li>
                        </ol>

                        <div className="security-note">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <div>
                                <strong>Your Privacy is Protected</strong>
                                <p>All prescriptions are handled with strict confidentiality according to medical privacy standards.</p>
                            </div>
                        </div>
                    </div>

                    {/* Upload Form */}
                    <div className="upload-form-section">
                        <form onSubmit={handleSubmit}>
                            {/* File Upload */}
                            <div className="form-group">
                                <label className="form-label">Prescription Image *</label>
                                <div
                                    className={`upload-zone ${dragActive ? 'drag-active' : ''} ${uploadedFile ? 'has-file' : ''} ${errors.file ? 'has-error' : ''}`}
                                    onDragEnter={handleDrag}
                                    onDragLeave={handleDrag}
                                    onDragOver={handleDrag}
                                    onDrop={handleDrop}
                                >
                                    <input
                                        type="file"
                                        id="file-upload"
                                        className="file-input"
                                        accept="image/jpeg,image/jpg,image/png,application/pdf"
                                        onChange={handleChange}
                                    />

                                    {uploadedFile ? (
                                        <div className="file-preview">
                                            {imagePreview && (
                                                <img src={imagePreview} alt="Prescription preview" className="preview-image" />
                                            )}
                                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <p className="file-name">{uploadedFile.name}</p>
                                            <p className="file-size">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline"
                                                onClick={() => {
                                                    setUploadedFile(null);
                                                    setImagePreview(null);
                                                }}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    ) : (
                                        <label htmlFor="file-upload" className="upload-label">
                                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                            </svg>
                                            <p className="upload-text">Drag and drop your prescription here</p>
                                            <p className="upload-subtext">or click to browse</p>
                                            <p className="upload-formats">Supports: JPG, PNG, PDF (Max 5MB)</p>
                                        </label>
                                    )}
                                </div>
                                {errors.file && <p className="error-message">{errors.file}</p>}
                            </div>

                            {/* Patient Information */}
                            <div className="form-section">
                                <h3>Patient Information</h3>

                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className={`form-input ${errors.name ? 'input-error' : ''}`}
                                        value={formData.name}
                                        onChange={handleInputChange}
                                    />
                                    {errors.name && <p className="error-message">{errors.name}</p>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="whatsapp_number" className="form-label">Your WhatsApp Number *</label>
                                    <div className="input-with-icon">
                                        <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                        <input
                                            type="tel"
                                            id="whatsapp_number"
                                            name="whatsapp_number"
                                            className={`form-input ${errors.whatsapp_number ? 'input-error' : ''}`}
                                            value={formData.whatsapp_number}
                                            onChange={handleInputChange}
                                            placeholder="+923001234567"
                                        />
                                    </div>
                                    {errors.whatsapp_number && <p className="error-message">{errors.whatsapp_number}</p>}
                                    <p className="input-hint">Include country code (e.g., +92 for Pakistan)</p>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="address" className="form-label">Delivery Address *</label>
                                    <textarea
                                        id="address"
                                        name="address"
                                        className={`form-textarea ${errors.address ? 'input-error' : ''}`}
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        rows="4"
                                    ></textarea>
                                    {errors.address && <p className="error-message">{errors.address}</p>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message" className="form-label">Additional Notes (Optional)</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        className="form-textarea"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        placeholder="Any special instructions or information for the pharmacist"
                                        rows="3"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="whatsapp-notice">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                <div>
                                    <p><strong>📱 Two Simple Steps:</strong></p>
                                    <p>1. Click the button below to open WhatsApp with your order details</p>
                                    <p>2. After sending the text, click 📎 in WhatsApp to attach and send your prescription image</p>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg submit-btn whatsapp-btn" disabled={!uploadedFile}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                Send via WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UploadPrescription;
