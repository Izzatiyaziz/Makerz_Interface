// slideshow //
let slideIndex = 0;
showSlides();

function showSlides() {
	let i;
	let slides = document.getElementsByClassName("mySlides");
	let dots = document.getElementsByClassName("dot");
	for (i = 0; i < slides.length; i++) {
		slides[i].style.display = "none";
	}
	slideIndex++;
	if (slideIndex > slides.length) {
		slideIndex = 1;
	}
	for (i = 0; i < dots.length; i++) {
		dots[i].className = dots[i].className.replace(" active", "");
	}
	slides[slideIndex - 1].style.display = "block";
	dots[slideIndex - 1].className += " active";
	setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// dropdown product //
/* When the user clicks on the button, 
toggle between hiding and showing the dropdown content */
function myFunction() {
	document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown if the user clicks outside of it
window.onclick = function (e) {
	if (!e.target.matches(".dropbtn")) {
		var myDropdown = document.getElementById("myDropdown");
		if (myDropdown.classList.contains("show")) {
			myDropdown.classList.remove("show");
		}
	}
};

/*linked product page*/
function goToProduct(url) {
	window.location.href = url;
}

/*buttonclickcategories*/

function handleClick() {
	var button = document.getElementById("myButton");
	button.classList.add("clicked");
}

/* checkout */

// Optional: Add JavaScript for form validation or other dynamic behaviors

function placeOrder() {
	document
		.getElementById("checkout-form")
		.addEventListener("submit", function (event) {
			event.preventDefault(); // Prevent the form from submitting

			// Example: Validate form fields before submission
			let fullname = document.getElementById("fullname").value.trim();
			let email = document.getElementById("email").value.trim();
			let phone = document.getElementById("phone").value.trim();
			let address = document.getElementById("address").value.trim();
			let cardnumber = document.getElementById("cardnumber").value.trim();
			let expdate = document.getElementById("expdate").value.trim();
			let cvv = document.getElementById("cvv").value.trim();
			let cardholder = document.getElementById("cardholder").value.trim();
			let terms = document.getElementById("terms").checked;

			// Example validation: Check if required fields are filled
			if (
				fullname === "" ||
				email === "" ||
				phone === "" ||
				address === "" ||
				cardnumber === "" ||
				expdate === "" ||
				cvv === "" ||
				cardholder === "" ||
				!terms
			) {
				alert(
					"Please fill out all required fields and agree to the terms and conditions."
				);
				return false;
			}

			// Example: Submit the form if validation passes (this is just a basic example)
			alert("Your order has been placed!"); // Replace with actual submission logic
			// You might redirect to a thank you page or handle the order placement via AJAX

			// For demonstration purposes, you might reset the form after submission
			document.getElementById("checkout-form").reset();
		});
}
/*print bill */
document
	.getElementById("checkout-form")
	.addEventListener("submit", function (event) {
		event.preventDefault(); // Prevent default form submission

		// Get form data
		let formData = new FormData(document.getElementById("checkout-form"));

		// Extract form values (example fields, adjust as per your form)
		let fullname = formData.get("firstname");
		let email = formData.get("email");
		let address = formData.get("address");
		let city = formData.get("city");
		let state = formData.get("state");
		let zip = formData.get("zip");

		// Example: Calculate total (replace with actual logic)
		let total = 100; // Replace with actual calculation

		// Generate bill content
		let billHTML = `
  <h2>Order Summary</h2>
  <h3>Billing Information</h3>
  <p><strong>Name:</strong> ${fullname}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Address:</strong> ${address}, ${city}, ${state}, ${zip}</p>
  <h3>Payment Information</h3>
  <!-- Include payment details here -->
  <h3>Total</h3>
  <p><strong>Total Amount:</strong> RM ${total}</p>
`;

		// Display bill in the bill container
		document.getElementById("bill-container").innerHTML = billHTML;

		// Optionally, print the bill
		setTimeout(function () {
			window.print();
		}, 500); // Delay printing to ensure bill content is fully rendered
	});
