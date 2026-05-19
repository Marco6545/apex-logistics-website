document.addEventListener('DOMContentLoaded', function() {

    // ======================== PAGE NAVIGATION ========================
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page-section');

    function switchPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active-section');
        });

        const activePage = document.getElementById(`${pageId}-page`);
        if (activePage) {
            activePage.classList.add('active-section');
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            if (pageId) {
                switchPage(pageId);
            }
        });
    });

    // ======================== TRACKING SYSTEM (MOCK DATABASE) ========================
    const mockShipments = {
        'AGL-9F3A-2X7P': { status: 'in_transit', location: 'Rotterdam Hub, Netherlands', eta: '2025-05-23 14:30 UTC', progress: 68, lastUpdate: 'Departed from sorting center', carrier: 'Air Priority' },
        'AGL-4B2D-8K1M': { status: 'delivered', location: 'Los Angeles Terminal, USA', eta: 'Delivered on 2025-05-20', progress: 100, lastUpdate: 'Signed by recipient - John Miller', carrier: 'Ocean Freight' },
        'AGL-7C5E-3W9Q': { status: 'delay', location: 'Customs checkpoint - Singapore', eta: 'Pending clearance', progress: 45, lastUpdate: 'Held for routine inspection', carrier: 'Sea Cargo' },
        'AGL-2A1F-6L4T': { status: 'pending', location: 'Origin warehouse - Shanghai', eta: 'Awaiting dispatch', progress: 15, lastUpdate: 'Label created, waiting pickup', carrier: 'Land Transport' },
        'AGL-5H8J-9K2L': { status: 'in_transit', location: 'Frankfurt Air Cargo Center', eta: '2025-05-24 09:15 UTC', progress: 82, lastUpdate: 'In transit to destination hub', carrier: 'Apex AirExpress' },
        'TVL-123456': { status: 'delivered', location: 'London Delivery Depot', eta: 'Delivered May 19', progress: 100, lastUpdate: 'Package received', carrier: 'Standard' }
    };

    function generateRandomTracking(id, source = 'home') {
        const statuses = ['in_transit', 'in_transit', 'pending', 'delivered'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        const locations = [
            'Dubai Logistics Hub', 'London Gateway', 'Tokyo International Terminal',
            'Singapore MegaPort', 'Rotterdam World Gateway', 'Chicago Rail Yard',
            'Mumbai Cargo Complex', 'Shanghai Yangshan Port'
        ];
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];

        let etaText = '';
        let progressVal = 0;
        let updateMsg = '';

        if (randomStatus === 'in_transit') {
            progressVal = Math.floor(Math.random() * 40) + 50;
            etaText = `2025-05-${Math.floor(Math.random() * 10) + 20} ${Math.floor(Math.random() * 24)}:00 UTC`;
            updateMsg = 'Vessel/aircraft en route, on schedule';
        } else if (randomStatus === 'delivered') {
            progressVal = 100;
            etaText = 'Delivered successfully - signature captured';
            updateMsg = 'Proof of delivery available';
        } else {
            progressVal = Math.floor(Math.random() * 25);
            etaText = 'Awaiting carrier pickup';
            updateMsg = 'Booking confirmed, processing';
        }

        return {
            status: randomStatus,
            location: randomLocation,
            eta: etaText,
            progress: progressVal,
            lastUpdate: updateMsg,
            carrier: 'Apex Global Logistics',
            isGenerated: true
        };
    }

    function renderTrackingResult(trackingId, shipmentData, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let statusText = '';
        let statusClass = '';
        let statusIcon = '';

        switch (shipmentData.status) {
            case 'in_transit':
                statusText = '● IN TRANSIT';
                statusClass = 'status-in-transit';
                statusIcon = '🚚';
                break;
            case 'delivered':
                statusText = '✓ DELIVERED';
                statusClass = 'status-delivered';
                statusIcon = '✅';
                break;
            case 'delay':
                statusText = '⚠ DELAY / EXCEPTION';
                statusClass = 'status-delay';
                statusIcon = '⚠️';
                break;
            default:
                statusText = '⏳ PENDING';
                statusClass = 'status-pending';
                statusIcon = '🕒';
        }

        const progressWidth = shipmentData.progress || 0;

        container.innerHTML = `
            <div class="tracking-detail-card">
                <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
                    <div style="flex: 2;">
                        <div class="status-badge ${statusClass}">${statusIcon} ${statusText}</div>
                        <h3 style="margin: 10px 0 5px;">📍 Current Location</h3>
                        <p style="font-weight: 600; font-size: 1.1rem;">${shipmentData.location}</p>
                        <p style="color: #5b7f9c; margin-top: 8px;"><i class="fas fa-clock"></i> Last update: ${shipmentData.lastUpdate}</p>
                        <p style="margin-top: 12px;"><i class="fas fa-calendar-alt"></i> Estimated: <strong>${shipmentData.eta}</strong></p>
                        <p style="margin-top: 8px;"><i class="fas fa-truck"></i> Carrier: ${shipmentData.carrier}</p>
                    </div>
                    <div style="flex: 1; min-width: 180px;">
                        <div style="background: #f0f7fc; border-radius: 28px; padding: 1rem;">
                            <p style="font-weight: 800; margin-bottom: 12px;"><i class="fas fa-chart-line"></i> JOURNEY PROGRESS</p>
                            <div style="background: #e2e8f0; border-radius: 40px; height: 10px; overflow: hidden;">
                                <div style="width: ${progressWidth}%; background: #e67e22; height: 10px; border-radius: 40px;"></div>
                            </div>
                            <p style="margin-top: 10px; font-weight: 700;">${progressWidth}% completed</p>
                            <hr style="margin: 15px 0; border-color: #e2e8f0;">
                            <p><i class="fas fa-qrcode"></i> <strong>ID:</strong> ${trackingId}</p>
                            <button class="share-track-btn" data-id="${trackingId}" style="margin-top: 12px; background: none; border: 1px solid #e67e22; border-radius: 30px; padding: 6px 14px; cursor: pointer; font-size: 0.7rem; color: #e67e22;">
                                <i class="fas fa-share-alt"></i> Share update
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const shareBtn = container.querySelector('.share-track-btn');
        if (shareBtn) {
            shareBtn.addEventListener('click', () => {
                alert(`🔗 Tracking link (simulated):\nhttps://apexglobelogistics.com/track/${trackingId}\nCurrent status: ${shipmentData.status.toUpperCase()}\nLocation: ${shipmentData.location}`);
            });
        }
    }

    const homeTrackBtn = document.getElementById('homeTrackBtn');
    const homeTrackingId = document.getElementById('homeTrackingId');
    const homeTrackResult = document.getElementById('homeTrackResult');

    function performHomeTracking() {
        const trackingId = homeTrackingId ? homeTrackingId.value.trim().toUpperCase() : '';
        if (!trackingId) {
            homeTrackResult.innerHTML = '<div class="tracking-detail-card" style="background:#fff5e6;"><i class="fas fa-exclamation-triangle"></i> Please enter a tracking ID (e.g., AGL-9F3A-2X7P)</div>';
            return;
        }

        homeTrackResult.innerHTML = '<div style="text-align:center; padding: 1rem;"><i class="fas fa-spinner fa-pulse"></i> Connecting to Apex satellite network...</div>';

        setTimeout(() => {
            const shipmentData = mockShipments[trackingId] ? { ...mockShipments[trackingId] } : generateRandomTracking(trackingId, 'home');
            renderTrackingResult(trackingId, shipmentData, 'homeTrackResult');
        }, 800);
    }

    if (homeTrackBtn) {
        homeTrackBtn.addEventListener('click', performHomeTracking);
    }
    if (homeTrackingId) {
        homeTrackingId.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performHomeTracking();
        });
    }

    const fullTrackBtn = document.getElementById('fullTrackBtn');
    const fullTrackingId = document.getElementById('fullTrackingId');
    const detailedResult = document.getElementById('detailedTrackingResult');

    function performFullTracking() {
        const trackingId = fullTrackingId ? fullTrackingId.value.trim().toUpperCase() : '';
        if (!trackingId) {
            detailedResult.innerHTML = '<div class="tracking-detail-card" style="background:#fff5e6;"><i class="fas fa-exclamation-triangle"></i> Please enter a valid Apex Globe tracking ID</div>';
            return;
        }

        detailedResult.innerHTML = '<div style="text-align:center; padding: 1rem;"><i class="fas fa-spinner fa-pulse"></i> Fetching real-time coordinates...</div>';

        setTimeout(() => {
            const shipmentData = mockShipments[trackingId] ? { ...mockShipments[trackingId] } : generateRandomTracking(trackingId, 'full');
            renderTrackingResult(trackingId, shipmentData, 'detailedTrackingResult');
        }, 800);
    }

    if (fullTrackBtn) {
        fullTrackBtn.addEventListener('click', performFullTracking);
    }
    if (fullTrackingId) {
        fullTrackingId.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performFullTracking();
        });
    }

    // ======================== TESTIMONIALS DATA ========================
    const testimonialsData = [
        { name: "Rebecca Chen - Singapore", text: "Apex Globe transformed my small craft business. Reliable international shipping with competitive rates. Their tracking accuracy improved my customer satisfaction significantly.", stars: 5 },
        { name: "Marcus T. - New York", text: "I trust Apex Globe with my sensitive electronics shipments. Their careful handling and secure packaging ensure my high-value items always arrive in perfect condition.", stars: 5 },
        { name: "Sophia L. - London", text: "The fragile handling service was exceptional for my grandmother's antique vase. Custom packaging and special handling ensured it arrived safely across the world.", stars: 5 },
        { name: "Daniel K. - Sydney", text: "Fast delivery at competitive rates. The most friendly and responsive customer service team I've ever worked with. Highly recommended!", stars: 4 },
        { name: "Elena V. - Dubai", text: "Real-time tracking gave me peace of mind during critical shipments. Apex Globe delivers exactly what they promise - transparency and speed.", stars: 5 }
    ];

    function loadTestimonials() {
        const testimonialContainer = document.getElementById('homeTestimonials');
        if (!testimonialContainer) return;

        testimonialContainer.innerHTML = '';
        const displayTestimonials = testimonialsData.slice(0, 3);
        displayTestimonials.forEach(t => {
            const starsHtml = '★'.repeat(t.stars) + '☆'.repeat(5 - t.stars);
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.innerHTML = `
                <div class="stars">${starsHtml}</div>
                <p>"${t.text}"</p>
                <h4>— ${t.name}</h4>
            `;
            testimonialContainer.appendChild(card);
        });
    }
    loadTestimonials();

    // ======================== FAQ ACCORDION ========================
    const faqData = [
        { question: "How long does delivery usually take?", answer: "Delivery times vary by destination and service type. Standard international shipping takes 5-10 business days, while express air freight takes 2-4 business days. You can get an exact ETA using your tracking ID." },
        { question: "How can I track my shipment?", answer: "Simply enter your unique Apex Globe tracking ID (format: AGL-XXXX-XXXX) on our Tracking page or homepage. Our system provides real-time location updates, status changes, and estimated delivery windows." },
        { question: "What should I do if my package is delayed?", answer: "Contact our 24/7 customer support immediately with your tracking ID. We'll investigate and provide updates within 2 hours. Most delays are resolved within 48 hours." },
        { question: "Do you deliver on weekends and holidays?", answer: "Yes, we offer weekend delivery options for premium services. Standard delivery operates Monday-Friday. Holiday schedules may vary by region — check our service alerts page." },
        { question: "How do I change the delivery address after shipping?", answer: "Address changes can be requested within 2 hours of shipment creation. Contact support immediately — additional fees may apply for re-routing." },
        { question: "What happens if I'm not available to receive my package?", answer: "Our couriers will leave a delivery notice. You can reschedule online, pick up from a local depot, or authorize a neighbor to receive the package." }
    ];

    function buildFAQ() {
        const faqContainer = document.getElementById('faqContainer');
        if (!faqContainer) return;

        faqContainer.innerHTML = '';
        faqData.forEach(item => {
            const faqItem = document.createElement('div');
            faqItem.className = 'faq-item';
            faqItem.innerHTML = `
                <div class="faq-question">
                    <span><i class="fas fa-question-circle" style="color:#e67e22; margin-right:10px;"></i> ${item.question}</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer">
                    <p>${item.answer}</p>
                </div>
            `;
            faqContainer.appendChild(faqItem);
        });

        document.querySelectorAll('.faq-item').forEach(item => {
            const questionDiv = item.querySelector('.faq-question');
            questionDiv.addEventListener('click', () => {
                item.classList.toggle('active');
            });
        });
    }
    buildFAQ();

    // ======================== CONTACT FORM HANDLER ========================
    const contactForm = document.getElementById('contactFormAction');
    const contactFeedback = document.getElementById('contactFormFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('contactName')?.value || '';
            const email = document.getElementById('contactEmail')?.value || '';

            if (!name || !email) {
                if (contactFeedback) contactFeedback.innerHTML = '<span style="color:#e67e22;">❌ Please fill in all required fields.</span>';
                return;
            }

            if (contactFeedback) {
                contactFeedback.innerHTML = '<span style="color:#27ae60;"><i class="fas fa-check-circle"></i> Thank you! An Apex Globe representative will contact you within 2 hours.</span>';
            }
            contactForm.reset();
            setTimeout(() => {
                if (contactFeedback) contactFeedback.innerHTML = '';
            }, 5000);
        });
    }

    // ======================== STATS ANIMATION (subtle) ========================
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions = { threshold: 0.3 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transform = 'scale(1.02)';
                setTimeout(() => { entry.target.style.transform = ''; }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));

    console.log('Apex Globe Logistics — Tracking ready. Demo IDs: AGL-9F3A-2X7P, AGL-4B2D-8K1M, AGL-7C5E-3W9Q');

    if (homeTrackingId && homeTrackingId.placeholder === 'e.g., AGL-9F3A-2X7P') {
        const demoHint = document.createElement('small');
        demoHint.style.display = 'block';
        demoHint.style.marginTop = '5px';
        demoHint.style.fontSize = '0.7rem';
        demoHint.style.color = '#e67e22';
        demoHint.innerHTML = '<i class="fas fa-info-circle"></i> Try demo ID: AGL-9F3A-2X7P';
        if (homeTrackingId.parentNode) {
            homeTrackingId.parentNode.appendChild(demoHint);
        }
    }

});