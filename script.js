
   
  
        // DOM REFERENCES
        const toggleBtn = document.getElementById('toggleBtn');
        const menuList = document.getElementById('menuList');
        const siteHeader = document.getElementById('siteHeader');
        
        // Mobile Navigation Toggle Controller
        toggleBtn.addEventListener('click', () => {
            menuList.classList.toggle('active-menu');
            const icon = toggleBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        });

        // Sticky Navbar Glass Scroll Mechanics
        window.addEventListener('scroll', () => {
            if(window.scrollY > 50) {
                siteHeader.classList.add('scrolled');
            } else {
                siteHeader.classList.remove('scrolled');
            }
        });

        // Multi-Tab Specialty Environment System
        function switchTab(event, tabId) {
            document.querySelectorAll('.tab-trigger').forEach(btn => btn.classList.remove('active-tab'));
            document.querySelectorAll('.tab-view').forEach(view => view.classList.remove('active-view'));
            
            event.currentTarget.classList.add('active-tab');
            document.getElementById(tabId).classList.add('active-view');
        }

        // Distinct Box Border BMI Calculator Computation Logic
        function calculateMetrics() {
            const weight = parseFloat(document.getElementById('inputWeight').value);
            const height = parseFloat(document.getElementById('inputHeight').value) / 100;
            const scoreDisplay = document.getElementById('bmiScore');
            const labelDisplay = document.getElementById('bmiLabel');
            const panel = document.getElementById('bmiResultPanel');

            if(!weight || !height || weight <= 0 || height <= 0) {
                alert('Please enter authentic positive values into the isolated computation segments.');
                return;
            }

            const bmi = (weight / (height * height)).toFixed(2);
            scoreDisplay.textContent = bmi;
            panel.classList.add('calculated');

            if(bmi < 18.5) {
                labelDisplay.innerHTML = "<span style='color: #eab308; font-weight:700;'>Underweight Range</span> - Adequate dietary integration required.";
            } else if(bmi >= 18.5 && bmi < 24.9) {
                labelDisplay.innerHTML = "<span style='color: #059669; font-weight:700;'>Optimal Healthy Matrix</span> - Keep maintaining current lifestyle.";
            } else if(bmi >= 25 && bmi < 29.9) {
                labelDisplay.innerHTML = "<span style='color: #ef4444; font-weight:700;'>Overweight Index</span> - Structured cardiovascular routine recommended.";
            } else {
                labelDisplay.innerHTML = "<span style='color: #7f1d1d; font-weight:700;'>Clinical Obesity Alert</span> - Medical specialist advisory required.";
            }
        }

        // Symptom Processing Logic
        let activeSymptoms = [];
        function toggleSymptom(element, symptomKey) {
            element.classList.toggle('selected');
            
            if(activeSymptoms.includes(symptomKey)) {
                activeSymptoms = activeSymptoms.filter(item => item !== symptomKey);
            } else {
                activeSymptoms.push(symptomKey);
            }

            const statusText = document.getElementById('symptomStatus');
            const container = document.getElementById('symptomOutputBox');

            if(activeSymptoms.length === 0) {
                statusText.innerHTML = "No Symptoms Flagged";
                container.style.backgroundColor = "#f1f5f9";
                container.style.borderColor = "var(--border-color)";
            } else if (activeSymptoms.includes('fever') && activeSymptoms.includes('cough')) {
                statusText.innerHTML = "⚠️ <span style='color:#ef4444;'>Respiratory Evaluation Flagged</span>: Potential viral incubation. Rest and drink fluids.";
                container.style.backgroundColor = "rgba(239, 68, 68, 0.03)";
                container.style.borderColor = "#ef4444";
            } else {
                statusText.innerHTML = "ℹ️ <span style='color:var(--accent);'>Mild Index Noted</span>: Monitor vitals continuously for 24-48 computational hours.";
                container.style.backgroundColor = "rgba(37, 99, 235, 0.03)";
                container.style.borderColor = "var(--accent)";
            }
        }

        // Staff Directory Filters System
        function filterStaff(event, targetedDept) {
            document.querySelectorAll('.filter-tag').forEach(tag => tag.classList.remove('active-tag'));
            event.currentTarget.classList.add('active-tag');

            document.querySelectorAll('.doctor-card').forEach(card => {
                if(targetedDept === 'all' || card.getAttribute('data-dept') === targetedDept) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        }

        // Appointment Form Pipeline Submission Listener
        document.getElementById('appointmentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('patientName').value;
            const dept = document.getElementById('targetDept').value;
            
            alert(`Transmission Successful!\n\nPatient: ${name}\nDepartment: ${dept}\nYour record block has been queued.`);
            document.getElementById('appointmentForm').reset();
        });
    