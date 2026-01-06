(() => {
  const supabaseUrl = "https://llyppytjqlcrzgeeqvjq.supabase.co";
  const supabaseKey = "sb_publishable_tRj6n5hsvE31YTz2k6ziXQ_B65UDINx"; // keep your real key here

  const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);

  const form = document.getElementById("contact-form");
  if (!form) {
    console.error("contact-form not found");
    return;
  }

  console.log("Form loaded:", form);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const { error } = await supabaseClient
      .from("contact_messages")
      .insert([{
        name: formData.get("name"),
        subject: formData.get("subject"),
        email: formData.get("email"),
        message: formData.get("message"),
      }]);

    if (error) {
      console.error(error);
      alert("❌ Error sending message: " + error.message);
    } else {
      alert("✅ Message sent successfully!");
      form.reset();
    }
  });
})();
