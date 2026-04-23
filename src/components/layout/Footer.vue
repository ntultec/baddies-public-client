<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <!-- Company Info -->
        <div class="footer-section">
          <div class="footer-logo">
            BADDIES<span class="gold">.CO.ZA</span>
          </div>
          <p class="footer-description">
            South Africa's premier escort directory. Handpicked, verified, and professional companions.
          </p>
          <div class="social-links">
            <a href="#" class="social-link" aria-label="Facebook">
              <svg class="social-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="Instagram">
              <svg class="social-icon" viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="5"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="Twitter">
              <svg class="social-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="WhatsApp">
              <svg class="social-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.51 3.69 1.47 5.27L2 22l5.07-1.5a9.97 9.97 0 0 0 4.97 1.41c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01A9.88 9.88 0 0 0 12.04 2zm.01 1.67c4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.23-8.23 8.23-1.52 0-2.98-.42-4.24-1.2l-.48-.29-3.01.89.96-2.92-.31-.51c-.86-1.39-1.32-2.99-1.32-4.64 0-4.54 3.69-8.23 8.23-8.23zm-2.08 4.89c-.2 0-.51.07-.78.34-.27.27-1.04 1.01-1.04 2.46 0 1.45 1.06 2.86 1.21 3.05.15.19 2.09 3.19 5.06 4.47.71.31 1.27.49 1.7.63.71.22 1.36.19 1.87.11.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.12-.25-.19-.52-.34-.27-.15-1.57-.77-1.81-.86-.25-.09-.42-.13-.6.13-.18.26-.69.86-.85 1.04-.16.18-.32.2-.59.07-.27-.13-1.14-.42-2.17-1.34-.8-.72-1.34-1.61-1.5-1.88-.16-.27-.02-.42.12-.55.13-.13.28-.34.42-.51.14-.17.19-.28.28-.47.09-.19.05-.36-.03-.51-.08-.15-.6-1.44-.82-1.97-.22-.53-.44-.46-.6-.46-.15 0-.32-.02-.5-.02z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer-section">
          <h3>Quick Links</h3>
          <ul class="footer-links">
            <li><router-link to="/home">🏠 Home</router-link></li>
            <li><router-link to="/about">ℹ️ About Us</router-link></li>
            <li><router-link to="/escorts">👥 Browse Escorts</router-link></li>
            <li><router-link to="/contact">📧 Contact</router-link></li>
          </ul>
        </div>

        <!-- Cities -->
        <div class="footer-section">
          <h3>Popular Cities</h3>
          <ul class="footer-links">
            <li><router-link to="/escorts?city=johannesburg">🏙️ Johannesburg</router-link></li>
            <li><router-link to="/escorts?city=cape-town">🌊 Cape Town</router-link></li>
            <li><router-link to="/escorts?city=durban">☀️ Durban</router-link></li>
            <li><router-link to="/escorts?city=pretoria">🏛️ Pretoria</router-link></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="footer-section">
          <h3>Contact Info</h3>
          <ul class="footer-contact">
            <li>
              <span class="contact-icon">📞</span>
              <span>+27 (0) 123 456 789</span>
            </li>
            <li>
              <span class="contact-icon">✉️</span>
              <span>info@baddies.co.za</span>
            </li>
            <li>
              <span class="contact-icon">💬</span>
              <span>WhatsApp: +27 (0) 123 456 789</span>
            </li>
            <li>
              <span class="contact-icon">📍</span>
              <span>Johannesburg, South Africa</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <div class="copyright">
          &copy; {{ currentYear }} BADDIES.CO.ZA. All rights reserved.
        </div>
        <div class="footer-bottom-links">
          <a href="#" @click.prevent="showPrivacy">🔒 Privacy Policy</a>
          <a href="#" @click.prevent="showTerms">📜 Terms of Service</a>
          <a href="#" @click.prevent="showDisclaimer">⚠️ Disclaimer</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useToast } from 'primevue/usetoast'

const toast = useToast()
const currentYear = computed(() => new Date().getFullYear())

const showPrivacy = () => {
  toast?.add({
    severity: 'info',
    summary: 'Privacy Policy',
    detail: 'Your privacy is our priority. All information is encrypted and never shared.',
    life: 5000
  })
}

const showTerms = () => {
  toast?.add({
    severity: 'info',
    summary: 'Terms of Service',
    detail: 'By using our service, you agree to our terms and conditions.',
    life: 5000
  })
}

const showDisclaimer = () => {
  toast?.add({
    severity: 'info',
    summary: 'Disclaimer',
    detail: 'This is an adult directory. You must be 18+ to use this service.',
    life: 5000
  })
}
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%);
  color: white;
  padding: 3rem 0 1.5rem;
  margin-top: 4rem;
  border-top: 1px solid rgba(212, 175, 55, 0.2);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

/* Logo Section */
.footer-logo {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1rem;
  letter-spacing: 1px;
}

.footer-logo .gold {
  color: #d4af37;
}

.footer-description {
  color: rgba(255,255,255,0.7);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
}

/* Social Links */
.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  width: 40px;
  height: 40px;
  background: rgba(255,255,255,0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.3s;
}

.social-link:hover {
  background: #d4af37;
  transform: translateY(-3px);
}

.social-icon {
  width: 20px;
  height: 20px;
  color: white;
}

.social-link:hover .social-icon {
  color: #000;
}

/* Footer Sections */
.footer-section h3 {
  font-size: 1.1rem;
  margin-bottom: 1.2rem;
  color: #d4af37;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.footer-links,
.footer-contact {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li,
.footer-contact li {
  margin-bottom: 0.75rem;
}

.footer-links a {
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  transition: all 0.3s;
  display: inline-block;
}

.footer-links a:hover {
  color: #d4af37;
  transform: translateX(5px);
}

/* Contact Info */
.footer-contact li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: rgba(255,255,255,0.7);
  font-size: 0.9rem;
}

.contact-icon {
  font-size: 1.1rem;
  min-width: 24px;
}

/* Footer Bottom */
.footer-bottom {
  padding-top: 2rem;
  border-top: 1px solid rgba(255,255,255,0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.copyright {
  color: rgba(255,255,255,0.5);
  font-size: 0.8rem;
}

.footer-bottom-links {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.footer-bottom-links a {
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  font-size: 0.8rem;
  transition: color 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.footer-bottom-links a:hover {
  color: #d4af37;
}

/* Responsive */
@media (max-width: 768px) {
  .footer {
    padding: 2rem 0 1rem;
  }
  
  .footer-grid {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 1.5rem;
  }
  
  .social-links {
    justify-content: center;
  }
  
  .footer-contact li {
    justify-content: center;
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
  
  .footer-bottom-links {
    justify-content: center;
  }
  
  .container {
    padding: 0 1rem;
  }
}
</style>