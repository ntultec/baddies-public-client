<template>
  <div class="contact-page">
    <!-- Hero Section -->
    <section class="contact-hero">
      <div class="container">
        <h1 class="hero-title">Get in Touch</h1>
        <p class="hero-subtitle">
          We're here to assist you 24/7. Reach out with any questions or booking inquiries.
        </p>
      </div>
    </section>

    <div class="container">
      <div class="contact-grid">
        <!-- Contact Information Cards -->
        <div class="contact-info">
          <div class="info-card">
            <div class="info-icon">📍</div>
            <h3>Visit Us</h3>
            <p>Johannesburg, South Africa</p>
            <p class="info-note">By appointment only</p>
          </div>

          <div class="info-card">
            <div class="info-icon">📞</div>
            <h3>Call Us</h3>
            <p class="phone-number">+27 (0) 123 456 789</p>
            <p class="info-note">Available 24/7 for bookings</p>
          </div>

          <div class="info-card">
            <div class="info-icon">✉️</div>
            <h3>Email Us</h3>
            <p>info@baddies.co.za</p>
            <p class="info-note">Support & General Inquiries</p>
          </div>

          <div class="info-card">
            <div class="info-icon">💬</div>
            <h3>WhatsApp</h3>
            <p>+27 (0) 123 456 789</p>
            <p class="info-note">Quick responses within minutes</p>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="contact-form-container">
          <div class="form-header">
            <h2>Send us a Message</h2>
            <p>Fill out the form below and we'll get back to you promptly</p>
          </div>

          <form @submit.prevent="submitForm" class="contact-form">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Full Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  v-model="form.name"
                  :class="{ 'error': errors.name }"
                  required
                />
                <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
              </div>

              <div class="form-group">
                <label for="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="form.email"
                  :class="{ 'error': errors.email }"
                  required
                />
                <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  v-model="form.phone"
                  placeholder="Optional"
                />
              </div>

              <div class="form-group">
                <label for="subject">Subject *</label>
                <select id="subject" v-model="form.subject" required>
                  <option value="">Select a subject</option>
                  <option value="">Join Baddies</option>
                  <option value="booking">Booking Inquiry</option>
                  <option value="support">Support Request</option>
                  <option value="feedback">Feedback</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="message">Message *</label>
              <textarea 
                id="message" 
                v-model="form.message"
                rows="6"
                :class="{ 'error': errors.message }"
                required
              ></textarea>
              <span v-if="errors.message" class="error-message">{{ errors.message }}</span>
            </div>

            <div class="form-checkbox">
              <input type="checkbox" id="privacy" v-model="form.privacy" required />
              <label for="privacy">
                I agree to the <a href="#" @click.prevent="showPrivacy">Privacy Policy</a> and understand my information will be handled securely *
              </label>
            </div>

            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              <span v-if="!isSubmitting">Send Message</span>
              <span v-else class="loading-spinner">Sending...</span>
            </button>
          </form>

          <!-- Success Message -->
          <div v-if="showSuccess" class="success-message">
            <div class="success-icon">✓</div>
            <h3>Message Sent Successfully!</h3>
            <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
            <button @click="showSuccess = false" class="close-success">Close</button>
          </div>
        </div>
      </div>

      <!-- Business Hours Section -->
      <div class="hours-section">
        <h2>Business Hours</h2>
        <div class="hours-grid">
          <div class="hour-item">
            <span class="day">Monday - Friday</span>
            <span class="time">9:00 AM - 10:00 PM</span>
          </div>
          <div class="hour-item">
            <span class="day">Saturday - Sunday</span>
            <span class="time">10:00 AM - 8:00 PM</span>
          </div>
          <div class="hour-item">
            <span class="day">Emergency Support</span>
            <span class="time">24/7 Hotline Available</span>
          </div>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-grid">
          <div 
            v-for="(faq, index) in faqs" 
            :key="index" 
            class="faq-item"
            @click="toggleFaq(index)"
          >
            <div class="faq-question">
              <h3>{{ faq.question }}</h3>
              <span class="faq-icon">{{ openFaqs[index] ? '−' : '+' }}</span>
            </div>
            <div v-show="openFaqs[index]" class="faq-answer">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Map Section -->
      <div class="map-section">
        <h2>Find Us</h2>
        <div class="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14353.608464378857!2d28.047316!3d-26.204103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950c1b2b9c7f6d%3A0x5c2c7f3e8d6b4a2!2sJohannesburg%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="400"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useToast } from 'primevue/usetoast'

const toast = useToast()
const isSubmitting = ref(false)
const showSuccess = ref(false)
const openFaqs = ref({})

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  privacy: false
})

const errors = reactive({
  name: '',
  email: '',
  message: ''
})

const faqs = [
  {
    question: 'How do I book an escort?',
    answer: 'You can book directly by calling our 24/7 hotline, sending a WhatsApp message, or filling out our contact form. Our team will assist you within minutes.'
  },
  {
    question: 'Are all escorts verified?',
    answer: 'Yes, 100% of our escorts undergo rigorous ID verification and background checks before being listed on our platform.'
  },
  {
    question: 'Is my information kept confidential?',
    answer: 'Absolutely. We take your privacy extremely seriously. All personal information is encrypted and never shared with third parties.'
  },
  {
    question: 'Can I cancel or reschedule?',
    answer: 'Yes, cancellations made 24 hours in advance are fully refundable. Same-day cancellations may incur a fee.'
  },
  {
    question: 'Do you offer outcalls to hotels?',
    answer: 'Yes, most of our escorts offer outcall services to reputable hotels. Travel fees may apply depending on distance.'
  }
]

const validateForm = () => {
  let isValid = true
  
  if (!form.name.trim()) {
    errors.name = 'Name is required'
    isValid = false
  } else {
    errors.name = ''
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!form.email.trim()) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!emailRegex.test(form.email)) {
    errors.email = 'Please enter a valid email address'
    isValid = false
  } else {
    errors.email = ''
  }
  
  if (!form.message.trim()) {
    errors.message = 'Message is required'
    isValid = false
  } else if (form.message.length < 10) {
    errors.message = 'Message must be at least 10 characters'
    isValid = false
  } else {
    errors.message = ''
  }
  
  if (!form.privacy) {
    toast?.add({
      severity: 'warn',
      summary: 'Privacy Policy',
      detail: 'Please agree to the privacy policy',
      life: 3000
    })
    isValid = false
  }
  
  return isValid
}

const submitForm = async () => {
  if (!validateForm()) return
  
  isSubmitting.value = true
  
  // Simulate API call - Replace with your actual API endpoint
  try {
    // const response = await api.post('/contact', form)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    showSuccess.value = true
    
    // Reset form
    form.name = ''
    form.email = ''
    form.phone = ''
    form.subject = ''
    form.message = ''
    form.privacy = false
    
    // Auto-hide success message after 5 seconds
    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
  } catch (error) {
    toast?.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Failed to send message. Please try again.',
      life: 5000
    })
  } finally {
    isSubmitting.value = false
  }
}

const toggleFaq = (index) => {
  openFaqs.value[index] = !openFaqs.value[index]
}

const showPrivacy = () => {
  toast?.add({
    severity: 'info',
    summary: 'Privacy Policy',
    detail: 'Your information is encrypted and never shared. We comply with all data protection regulations.',
    life: 5000
  })
}
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #ffffff 100%);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Hero Section */
.contact-hero {
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  padding: 5rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.contact-hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="rgba(212,175,55,0.05)" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>') repeat-x bottom;
  opacity: 0.3;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  color: white;
  margin-bottom: 1rem;
  position: relative;
  z-index: 2;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: rgba(255,255,255,0.8);
  max-width: 600px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

/* Contact Grid */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
  padding: 4rem 0;
}

/* Contact Info Cards */
.contact-info {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.info-card {
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.info-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.12);
}

.info-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.info-card h3 {
  font-size: 1.1rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.info-card p {
  color: #6b7280;
  font-size: 0.9rem;
  margin: 0.25rem 0;
}

.phone-number {
  font-size: 1.1rem !important;
  font-weight: 600;
  color: #059669 !important;
}

.info-note {
  font-size: 0.75rem !important;
  color: #9ca3af !important;
  margin-top: 0.5rem !important;
}

/* Contact Form */
.contact-form-container {
  background: white;
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0,0,0,0.08);
}

.form-header {
  text-align: center;
  margin-bottom: 2rem;
}

.form-header h2 {
  font-size: 1.8rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: #6b7280;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.75rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 0.95rem;
  transition: all 0.2s;
  font-family: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 0 3px rgba(212,175,55,0.1);
}

.form-group input.error,
.form-group textarea.error {
  border-color: #ef4444;
}

.error-message {
  font-size: 0.75rem;
  color: #ef4444;
  margin-top: 0.25rem;
}

.form-checkbox {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0.5rem 0;
}

.form-checkbox input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.form-checkbox label {
  font-size: 0.85rem;
  color: #6b7280;
  cursor: pointer;
}

.form-checkbox a {
  color: #d4af37;
  text-decoration: none;
}

.form-checkbox a:hover {
  text-decoration: underline;
}

.submit-btn {
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  border: none;
  padding: 1rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(212,175,55,0.3);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.loading-spinner {
  display: inline-block;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Success Message */
.success-message {
  margin-top: 2rem;
  padding: 2rem;
  background: #f0fdf4;
  border-radius: 16px;
  text-align: center;
  animation: slideUp 0.5s ease;
}

.success-icon {
  width: 60px;
  height: 60px;
  background: #059669;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: 0 auto 1rem;
}

.success-message h3 {
  color: #065f46;
  margin-bottom: 0.5rem;
}

.success-message p {
  color: #6b7280;
}

.close-success {
  margin-top: 1rem;
  padding: 0.5rem 1.5rem;
  background: #059669;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Hours Section */
.hours-section {
  background: white;
  border-radius: 24px;
  padding: 2rem;
  margin: 2rem 0;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.hours-section h2 {
  font-size: 1.8rem;
  color: #1f2937;
  margin-bottom: 1.5rem;
}

.hours-grid {
  display: flex;
  justify-content: center;
  gap: 3rem;
  flex-wrap: wrap;
}

.hour-item {
  text-align: center;
}

.day {
  display: block;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.time {
  color: #059669;
  font-weight: 500;
}

/* FAQ Section */
.faq-section {
  margin: 3rem 0;
}

.faq-section h2 {
  text-align: center;
  font-size: 1.8rem;
  color: #1f2937;
  margin-bottom: 2rem;
}

.faq-grid {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: white;
  border-radius: 12px;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.08);
}

.faq-item:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
}

.faq-question h3 {
  font-size: 1rem;
  color: #1f2937;
  margin: 0;
}

.faq-icon {
  font-size: 1.25rem;
  font-weight: 600;
  color: #d4af37;
}

.faq-answer {
  padding: 0 1.5rem 1.25rem 1.5rem;
  border-top: 1px solid #e5e7eb;
}

.faq-answer p {
  color: #6b7280;
  line-height: 1.6;
}

/* Map Section */
.map-section {
  margin: 3rem 0 4rem;
}

.map-section h2 {
  text-align: center;
  font-size: 1.8rem;
  color: #1f2937;
  margin-bottom: 2rem;
}

.map-container {
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

/* Responsive */
@media (max-width: 968px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .contact-info {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
    padding: 0 1rem;
  }
  
  .container {
    padding: 0 1rem;
  }
  
  .hours-grid {
    flex-direction: column;
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .contact-info {
    grid-template-columns: 1fr;
  }
  
  .contact-form-container {
    padding: 1.5rem;
  }
  
  .form-header h2 {
    font-size: 1.5rem;
  }
}
</style>