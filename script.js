<script>
         <script src ="script.js"></script>
        document.addEventListener('DOMContentLoaded', function() {
            // Mobile Navigation Toggle
            const mobileNavToggle = document.getElementById('mobileNavToggle');
            const mainNav = document.getElementById('mainNav');
            
            mobileNavToggle.addEventListener('click', function() {
                mainNav.classList.toggle('active');
            });
            
            // Careers Modal
            const careersLink = document.getElementById('careersLink');
            const careersModal = document.getElementById('careersModal');
            const closeCareers = document.getElementById('closeCareers');
            const careersBackBtn = document.getElementById('careersBackBtn');
            
            careersLink.addEventListener('click', function(e) {
                e.preventDefault();
                careersModal.style.display = 'flex';
            });
            
            closeCareers.addEventListener('click', function() {
                careersModal.style.display = 'none';
            });
            
            careersBackBtn.addEventListener('click', function() {
                careersModal.style.display = 'none';
            });
            
            // FAQ Modal
            const faqLink = document.getElementById('faqLink');
            const faqModal = document.getElementById('faqModal');
            const closeFaq = document.getElementById('closeFaq');
            const faqBackBtn = document.getElementById('faqBackBtn');
            const quizOptions = document.querySelectorAll('.quiz-option');
            const quizAnswer = document.getElementById('quizAnswer');
            const answerText = document.getElementById('answerText');
            
            faqLink.addEventListener('click', function(e) {
                e.preventDefault();
                faqModal.style.display = 'flex';
            });
            
            closeFaq.addEventListener('click', function() {
                faqModal.style.display = 'none';
            });
            
            faqBackBtn.addEventListener('click', function() {
                faqModal.style.display = 'none';
            });
            
            // Quiz Option Selection
            quizOptions.forEach(option => {
                option.addEventListener('click', function() {
                    const question = this.getAttribute('data-question');
                    const answer = this.getAttribute('data-answer');
                    
                    // Remove selected class from all options in the same question
                    const questionOptions = document.querySelectorAll(`.quiz-option[data-question="${question}"]`);
                    questionOptions.forEach(opt => {
                        opt.classList.remove('selected');
                        opt.querySelector('.option-checkbox').classList.remove('checked');
                    });
                    
                    // Add selected class to clicked option
                    this.classList.add('selected');
                    this.querySelector('.option-checkbox').classList.add('checked');
                    
                    // Show answer
                    if (question === '1') {
                        if (answer === 'yes') {
                            answerText.textContent = " Yes, absolutely! Easy Bin Enterprises provides comprehensive waste management coverage across every corner of Nairobi County. Our extensive logistics network ensures no location is beyond our reach";
                        } else {
                            answerText.textContent = "No, we not only serve the CBD alone";
                        }
                    } else if (question === '2') {
                        if (answer === 'yes') {
                            answerText.textContent = "MON - FRI 6:00AM- 6:00PM"
                            answerText.textContent = "we  have rigid limitations - our scheduling is designed around your operational needs. We understand that waste management isn't a 9-to-5 business.";
                        }
                    }
                    
                    quizAnswer.style.display = 'block';
                });
            });
            
            // Image Slider
            const sliderContainer = document.getElementById('sliderContainer');
            let slideIndex = 0;
            
            function slideImages() {
                slideIndex++;
                if (slideIndex >= sliderContainer.children.length) {
                    slideIndex = 0;
                }
                sliderContainer.style.transform = `translateX(-${slideIndex * 100}%)`;
            }
            
            // Start automatic sliding
            setInterval(slideImages, 4000);
            
            // Close modals when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target === careersModal) {
                    careersModal.style.display = 'none';
                }
                if (e.target === faqModal) {
                    faqModal.style.display = 'none';
                }
            });
        });
    </script>