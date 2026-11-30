    let currentRole = "";
    let selectedName = "";
    let selectedHospital = "";
    let registrationData = {};

    // =====================================
    // EMAILJS CONFIGURATION
    // =====================================

    // Replace these three values with your EmailJS details.
    const EMAILJS_PUBLIC_KEY = "Tl7NQyAxsGDxenq7R";
    const EMAILJS_SERVICE_ID = "service_ywqi7km";
    const EMAILJS_TEMPLATE_ID = "template_n4k4e8w";

    // Initialize EmailJS.
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });

    const hospitals = {
        city: {
            name: "City General Hospital",
            address: "123 Main Road, Sample City",
            contact: "6303017791"
        },

        care: {
            name: "Care Medical Centre",
            address: "456 Central Avenue, Sample City",
            contact: "8096424912"
        }
    };

    // Show pages.
    function showPage(pageId) {
        document.querySelectorAll(".page").forEach(function(page) {
            page.classList.remove("active");
        });

        const page = document.getElementById(pageId);

        if (page) {
            page.classList.add("active");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Safely display text.
    function setText(id, value) {
        document.getElementById(id).textContent =
            value || "Not provided";
    }

    // Read form information.
    function readForm(fields) {
        const data = {};

        for (const key in fields) {
            const element = document.getElementById(fields[key]);

            if (element.type === "file") {
                data[key] = element.files.length
                    ? element.files[0].name
                    : "No file selected";
            } else {
                data[key] = element.value.trim();
            }
        }

        return data;
    }

    // =====================================
    // SEND APPLICATION EMAIL
    // =====================================

    async function sendApplicationEmail(data, role, hospital) {
        const templateParams = {
            user_name: data.name,
            user_email: data.email,
            user_age: data.age,
            user_mobile: data.mobile,
            user_city: data.city,
            user_blood: data.blood,
            organ_name: data.organ,
            registration_type: role,
            hospital_name: hospital.name
        };

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams
            );

            return true;
        } catch (error) {
            console.error("EmailJS error:", error);
            return false;
        }
    }

    // =====================================
    // DONOR FORM
    // =====================================

    document.getElementById("donorForm").addEventListener(
        "submit",
        function(event) {
            event.preventDefault();

            currentRole = "Donor";

            registrationData = readForm({
                name: "dName",
                age: "dAge",
                mobile: "dMobile",
                email: "dEmail",
                aadhaar: "dAadhaar",
                blood: "dBlood",
                city: "dCity",
                gender: "dGender",
                organ: "dOrgan",
                info: "dInfo"
            });

            selectedName = registrationData.name;

            selectedHospital =
                document.getElementById("dHospital").value;

            registrationData.prescription = "";

            showPage("declaration");
        }
    );

    // =====================================
    // RECEIVER FORM
    // =====================================

    document.getElementById("receiverForm").addEventListener(
        "submit",
        function(event) {
            event.preventDefault();

            currentRole = "Receiver";

            registrationData = readForm({
                name: "rName",
                age: "rAge",
                mobile: "rMobile",
                email: "rEmail",
                aadhaar: "rAadhaar",
                blood: "rBlood",
                city: "rCity",
                gender: "rGender",
                organ: "rOrgan",
                info: "rInfo",
                prescription: "rPrescription"
            });

            selectedName = registrationData.name;

            selectedHospital =
                document.getElementById("rHospital").value;

            showPage("declaration");
        }
    );

    // =====================================
    // DECLARATION FORM
    // =====================================

    document.getElementById("declarationForm").addEventListener(
        "submit",
        async function(event) {
            event.preventDefault();

            const hospital = hospitals[selectedHospital];

            if (!hospital) {
                alert("Please select a hospital.");
                return;
            }

            const submitButton =
                this.querySelector('button[type="submit"]');

            submitButton.disabled = true;
            submitButton.textContent = "Sending Email...";

            displayRegistrationDetails(hospital);
            showPage("hospital");

            try {
                const emailSent = await sendApplicationEmail(
                    registrationData,
                    currentRole,
                    hospital
                );

                if (emailSent) {
                    alert(
                        "Application details email sent successfully to " +
                        registrationData.email +
                        ". Please check your inbox or spam folder."
                    );
                } else {
                    alert(
                        "Registration details are displayed, but the email could not be sent. " +
                        "Please check your EmailJS IDs, template settings, and internet connection."
                    );
                }
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = "Accept and Continue";
            }
        }
    );

    // =====================================
    // DISPLAY REGISTRATION DETAILS
    // =====================================

    function displayRegistrationDetails(hospital) {
        setText("summaryRole", currentRole);
        setText("summaryName", registrationData.name);
        setText("summaryAge", registrationData.age);
        setText("summaryMobile", registrationData.mobile);
        setText("summaryEmail", registrationData.email);

        // Mask Aadhaar number.
        const aadhaar = registrationData.aadhaar || "";

        const maskedAadhaar = aadhaar.length === 12
            ? "XXXXXXXX" + aadhaar.slice(-4)
            : "Not provided";

        setText("summaryAadhaar", maskedAadhaar);
        setText("summaryBlood", registrationData.blood);
        setText("summaryCity", registrationData.city);
        setText("summaryGender", registrationData.gender);
        setText("summaryOrgan", registrationData.organ);
        setText("summaryInfo", registrationData.info);

        if (currentRole === "Receiver") {
            setText(
                "summaryPrescription",
                registrationData.prescription
            );

            document.getElementById("prescriptionRow").style.display =
                "block";
        } else {
            document.getElementById("prescriptionRow").style.display =
                "none";
        }

        setText("hospitalName", hospital.name);
        setText("hospitalAddress", hospital.address);
        setText("hospitalContact", hospital.contact);
    }

    // =====================================
    // BACK TO FORM
    // =====================================

    function goBackToForm() {
        if (currentRole === "Donor") {
            showPage("donor");
        } else {
            showPage("receiver");
        }
    }

    // =====================================
    // LOGIN INTERFACE
    // =====================================

    document.getElementById("loginForm").addEventListener(
        "submit",
        function(event) {
            event.preventDefault();

            const message =
                document.getElementById("loginMessage");

            message.textContent =
                "The login interface is not connected to an account system.";

            message.className = "message success";
        }
    );
