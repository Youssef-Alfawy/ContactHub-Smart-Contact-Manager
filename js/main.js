var contacts = [];
var contactModal;
var selectedAvatar = "";
var editingContactId = null;
var currentSearchQuery = "";

// El function di btgeb element mn el HTML.
function getElement(id) {
  return document.getElementById(id);
}

// El function di bt3mel ID mokhtalef le kol contact.
function generateId() {
  return (
    "contact_" + new Date().getTime() + "_" + Math.floor(Math.random() * 100000)
  );
}

// El function di btgeb awal 7arf mn kol kelma fel esm.
function getInitials(name) {
  var words;
  var initials = "";

  name = String(name || "").trim();

  if (name === "") {
    return "?";
  }

  words = name.split(/\s+/);
  initials += words[0].charAt(0);

  if (words.length > 1) {
    initials += words[1].charAt(0);
  }

  return initials.toUpperCase();
}

// El function di bte5aly el text safe lama yet7at fel HTML.
function escapeHTML(value) {
  var text = String(value === null || value === undefined ? "" : value);

  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// El function di btload el contacts mn Local Storage.
function loadContacts() {
  var savedContacts = localStorage.getItem("contacts");
  var i;
  var contact;

  contacts = [];

  if (!savedContacts) {
    return;
  }

  try {
    savedContacts = JSON.parse(savedContacts);

    if (!Array.isArray(savedContacts)) {
      return;
    }

    for (i = 0; i < savedContacts.length; i++) {
      contact = savedContacts[i];

      if (contact && contact.id) {
        contacts.push({
          id: String(contact.id),
          name: String(contact.name || ""),
          phone: String(contact.phone || ""),
          email: String(contact.email || ""),
          address: String(contact.address || ""),
          notes: String(contact.notes || ""),
          group: String(contact.group || "other"),
          avatar: String(contact.avatar || ""),
          isFavorite: contact.isFavorite === true,
          isEmergency: contact.isEmergency === true,
          createdAt: contact.createdAt || new Date().toISOString(),
        });
      }
    }
  } catch (error) {
    contacts = [];
    console.error("Could not load contacts:", error);
  }
}

// El function di btsave kol el contacts fel Local Storage.
function saveContacts() {
  try {
    localStorage.setItem("contacts", JSON.stringify(contacts));
    return true;
  } catch (error) {
    showMessage(
      "Storage Error",
      "Could not save the contact. Try using a smaller photo.",
      "error",
    );

    return false;
  }
}

// El function di btgeb contact mn el ID.
function getContactById(id) {
  var i;

  for (i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      return contacts[i];
    }
  }

  return null;
}

// El function di bt3mel contact gedid.
function addContact(data) {
  var contact = {
    id: generateId(),
    name: data.name,
    phone: data.phone,
    email: data.email,
    address: data.address,
    notes: data.notes,
    group: data.group,
    avatar: data.avatar,
    isFavorite: data.isFavorite,
    isEmergency: data.isEmergency,
    createdAt: new Date().toISOString(),
  };

  contacts.push(contact);

  if (!saveContacts()) {
    contacts.pop();
    return false;
  }

  return true;
}

// El function di bt3adel contact mawgood.
function updateContact(id, data) {
  var contact = getContactById(id);
  var oldContact;

  if (!contact) {
    return false;
  }

  oldContact = {
    name: contact.name,
    phone: contact.phone,
    email: contact.email,
    address: contact.address,
    notes: contact.notes,
    group: contact.group,
    avatar: contact.avatar,
    isFavorite: contact.isFavorite,
    isEmergency: contact.isEmergency,
  };

  contact.name = data.name;
  contact.phone = data.phone;
  contact.email = data.email;
  contact.address = data.address;
  contact.notes = data.notes;
  contact.group = data.group;
  contact.avatar = data.avatar;
  contact.isFavorite = data.isFavorite;
  contact.isEmergency = data.isEmergency;

  if (!saveContacts()) {
    contact.name = oldContact.name;
    contact.phone = oldContact.phone;
    contact.email = oldContact.email;
    contact.address = oldContact.address;
    contact.notes = oldContact.notes;
    contact.group = oldContact.group;
    contact.avatar = oldContact.avatar;
    contact.isFavorite = oldContact.isFavorite;
    contact.isEmergency = oldContact.isEmergency;

    return false;
  }

  return true;
}

// El function di btemsa7 contact.
function deleteContact(id) {
  var i;
  var deletedContact;

  for (i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      deletedContact = contacts.splice(i, 1)[0];

      if (!saveContacts()) {
        contacts.splice(i, 0, deletedContact);
        return false;
      }

      return true;
    }
  }

  return false;
}

// El function di bt3mel search bel esm aw el phone aw el email.
function searchContacts(query) {
  var results = [];
  var value = String(query || "")
    .toLowerCase()
    .trim();
  var i;
  var contact;

  for (i = 0; i < contacts.length; i++) {
    contact = contacts[i];

    if (
      contact.name.toLowerCase().indexOf(value) !== -1 ||
      contact.phone.toLowerCase().indexOf(value) !== -1 ||
      contact.email.toLowerCase().indexOf(value) !== -1
    ) {
      results.push(contact);
    }
  }

  return results;
}

// El function di btgeb el favorite contacts.
function getFavorites() {
  var results = [];
  var i;

  for (i = 0; i < contacts.length; i++) {
    if (contacts[i].isFavorite) {
      results.push(contacts[i]);
    }
  }

  return results;
}

// El function di btgeb el emergency contacts.
function getEmergency() {
  var results = [];
  var i;

  for (i = 0; i < contacts.length; i++) {
    if (contacts[i].isEmergency) {
      results.push(contacts[i]);
    }
  }

  return results;
}

// El function di btcheck esm el contact.
function validateName(name) {
  var pattern = /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/;
  return pattern.test(String(name || "").trim());
}

// El function di btcheck raqam el phone.
function validatePhone(phone) {
  var pattern = /^(\+20|0020|20)?0?1[0125][0-9]{8}$/;
  return pattern.test(String(phone || "").replace(/[\s-]/g, ""));
}

// El function di btcheck el email.
function validateEmail(email) {
  var pattern = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  email = String(email || "").trim();

  if (email === "") {
    return true;
  }

  return pattern.test(email);
}

// El function di btshof law el phone metkarrer.
function checkDuplicatePhone(phone, id) {
  var newPhone = String(phone || "").replace(/[\s-]/g, "");
  var oldPhone;
  var i;

  for (i = 0; i < contacts.length; i++) {
    oldPhone = contacts[i].phone.replace(/[\s-]/g, "");

    if (oldPhone === newPhone && contacts[i].id !== id) {
      return true;
    }
  }

  return false;
}

// El function di bt3red messages.
function showMessage(title, message, icon) {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      title: title,
      text: message,
      icon: icon,
      confirmButtonColor: "#6366f1",
    });
  } else {
    alert(title + "\n" + message);
  }
}

// El function di bt3mel validation lel input.
function setInputError(id, valid) {
  var input = getElement(id);

  if (!input) {
    return;
  }

  if (valid) {
    input.classList.remove("is-invalid");
  } else {
    input.classList.add("is-invalid");
  }
}

// El functions di btcheck el inputs waqt el ketaba.
function validateNameInput() {
  setInputError("fullName", validateName(getElement("fullName").value));
}

function validatePhoneInput() {
  setInputError("phoneNumber", validatePhone(getElement("phoneNumber").value));
}

function validateEmailInput() {
  setInputError(
    "emailAddress",
    validateEmail(getElement("emailAddress").value),
  );
}

// El function di btemsa7 ay validation errors.
function clearValidation() {
  setInputError("fullName", true);
  setInputError("phoneNumber", true);
  setInputError("emailAddress", true);
}

// El function di bt3mel HTML lel avatar.
function createAvatarHTML(contact) {
  if (contact.avatar) {
    return (
      '<img src="' +
      escapeHTML(contact.avatar) +
      '" alt="' +
      escapeHTML(contact.name) +
      '">'
    );
  }

  return escapeHTML(getInitials(contact.name));
}

// El function di bt3mel HTML lel contact card.
function createContactCardHTML(contact) {
  var favoriteClass = contact.isFavorite ? "active" : "";
  var favoriteIcon = contact.isFavorite ? "fas fa-star" : "far fa-star";
  var emergencyClass = contact.isEmergency ? "active" : "";
  var emergencyIcon = contact.isEmergency ? "fas fa-heart" : "far fa-heart";
  var group = contact.group || "other";
  var emailButton;

  if (contact.email) {
    emailButton =
      '<a href="mailto:' +
      escapeHTML(contact.email) +
      '" class="contact-action email" title="Send Email">' +
      '<i class="fas fa-envelope"></i>' +
      "</a>";
  } else {
    emailButton =
      '<button type="button" class="contact-action email" ' +
      'data-action="no-email" title="No Email">' +
      '<i class="fas fa-envelope"></i>' +
      "</button>";
  }

  return (
    '<div class="col-md-6">' +
    '<div class="contact-card">' +
    '<div class="contact-header">' +
    '<div class="contact-avatar ' +
    (contact.isFavorite ? "favorite " : "") +
    (contact.isEmergency ? "emergency" : "") +
    '">' +
    createAvatarHTML(contact) +
    "</div>" +
    '<div class="contact-info">' +
    "<h4>" +
    escapeHTML(contact.name) +
    "</h4>" +
    "</div>" +
    "</div>" +
    '<div class="contact-details">' +
    '<div class="contact-detail phone">' +
    '<i class="fas fa-phone"></i>' +
    '<a href="tel:' +
    escapeHTML(contact.phone) +
    '">' +
    escapeHTML(contact.phone) +
    "</a>" +
    "</div>" +
    '<div class="contact-detail email">' +
    '<i class="fas fa-envelope"></i>' +
    (contact.email
      ? '<a href="mailto:' +
        escapeHTML(contact.email) +
        '">' +
        escapeHTML(contact.email) +
        "</a>"
      : "<span>No email</span>") +
    "</div>" +
    '<div class="contact-detail address">' +
    '<i class="fas fa-map-marker-alt"></i>' +
    "<span>" +
    escapeHTML(contact.address || "No address") +
    "</span>" +
    "</div>" +
    "</div>" +
    '<div class="contact-tags">' +
    '<span class="tag ' +
    escapeHTML(group) +
    '">' +
    escapeHTML(group.charAt(0).toUpperCase() + group.slice(1)) +
    "</span>" +
    (contact.isEmergency
      ? '<span class="tag emergency">' +
        '<i class="fas fa-heartbeat"></i> Emergency' +
        "</span>"
      : "") +
    "</div>" +
    (contact.notes
      ? '<p class="contact-notes">' + escapeHTML(contact.notes) + "</p>"
      : "") +
    '<div class="contact-actions">' +
    '<a href="tel:' +
    escapeHTML(contact.phone) +
    '" class="contact-action call" title="Call">' +
    '<i class="fas fa-phone"></i>' +
    "</a>" +
    emailButton +
    '<button type="button" class="contact-action favorite ' +
    favoriteClass +
    '" data-action="favorite" data-id="' +
    escapeHTML(contact.id) +
    '" title="Favorite">' +
    '<i class="' +
    favoriteIcon +
    '"></i>' +
    "</button>" +
    '<button type="button" class="contact-action emergency ' +
    emergencyClass +
    '" data-action="emergency" data-id="' +
    escapeHTML(contact.id) +
    '" title="Emergency">' +
    '<i class="' +
    emergencyIcon +
    '"></i>' +
    "</button>" +
    '<button type="button" class="contact-action" ' +
    'data-action="edit" data-id="' +
    escapeHTML(contact.id) +
    '" title="Edit">' +
    '<i class="fas fa-edit"></i>' +
    "</button>" +
    '<button type="button" class="contact-action delete" ' +
    'data-action="delete" data-id="' +
    escapeHTML(contact.id) +
    '" title="Delete">' +
    '<i class="fas fa-trash"></i>' +
    "</button>" +
    "</div>" +
    "</div>" +
    "</div>"
  );
}

// El function di bt3red el contacts fel grid.
function renderContacts(list) {
  var container = getElement("rowData");
  var html = "";
  var i;

  if (!container) {
    return;
  }

  if (list.length === 0) {
    container.innerHTML =
      '<div class="col-12">' +
      '<div class="empty-state">' +
      "<h4>No contacts found</h4>" +
      "<p>Add a new contact to get started.</p>" +
      "</div>" +
      "</div>";

    return;
  }

  for (i = 0; i < list.length; i++) {
    html += createContactCardHTML(list[i]);
  }

  container.innerHTML = html;
}

// El function di bt3mel sidebar card.
function createSidebarCard(contact, type) {
  return (
    '<div class="sidebar-contact-card">' +
    '<div class="sidebar-contact-avatar">' +
    createAvatarHTML(contact) +
    "</div>" +
    '<div class="sidebar-contact-info">' +
    "<h5>" +
    escapeHTML(contact.name) +
    "</h5>" +
    "<p>" +
    escapeHTML(contact.phone) +
    "</p>" +
    "</div>" +
    '<a href="tel:' +
    escapeHTML(contact.phone) +
    '" class="sidebar-call-btn ' +
    type +
    '-call" title="Call">' +
    '<i class="fas fa-phone"></i>' +
    "</a>" +
    "</div>"
  );
}

// El function di bt3red el favorites fel sidebar.
function renderFavorites() {
  var container = getElement("favoritesList");
  var favorites = getFavorites();
  var html = "";
  var i;

  if (!container) {
    return;
  }

  if (favorites.length === 0) {
    container.innerHTML =
      '<p class="empty-state">No favorite contacts yet.</p>';
    return;
  }

  for (i = 0; i < favorites.length; i++) {
    html += createSidebarCard(favorites[i], "favorites");
  }

  container.innerHTML = html;
}

// El function di bt3red el emergency fel sidebar.
function renderEmergency() {
  var container = getElement("emergencyList");
  var emergency = getEmergency();
  var html = "";
  var i;

  if (!container) {
    return;
  }

  if (emergency.length === 0) {
    container.innerHTML =
      '<p class="empty-state">No emergency contacts yet.</p>';
    return;
  }

  for (i = 0; i < emergency.length; i++) {
    html += createSidebarCard(emergency[i], "emergency");
  }

  container.innerHTML = html;
}

// El function di bt3adel el numbers fel dashboard.
function renderStats() {
  getElement("totalContacts").textContent = contacts.length;
  getElement("favoritesCount").textContent = getFavorites().length;
  getElement("emergencyCount").textContent = getEmergency().length;
  getElement("contactsCount").textContent = contacts.length;
}

// El function di bt3mel render lel page kolaha.
function renderApp() {
  var visibleContacts;

  if (currentSearchQuery) {
    visibleContacts = searchContacts(currentSearchQuery);
  } else {
    visibleContacts = contacts;
  }

  renderContacts(visibleContacts);
  renderFavorites();
  renderEmergency();
  renderStats();
}

// El function di bt3adel buttons 7asab Add aw Edit.
function setModalButtons(isEditing) {
  var saveButton = getElement("saveContactBtn");
  var updateButton = getElement("updateContactBtn");

  if (isEditing) {
    saveButton.classList.add("d-none");
    updateButton.classList.remove("d-none");
  } else {
    saveButton.classList.remove("d-none");
    updateButton.classList.add("d-none");
  }
}

// El function di btreset el form.
function resetContactForm() {
  getElement("contactForm").reset();
  getElement("photoInput").value = "";

  editingContactId = null;
  selectedAvatar = "";

  getElement("addContactModalLabel").textContent = "Add New Contact";

  setModalButtons(false);
  clearValidation();
  updatePhotoPreview("");
}

// El function di btfta7 modal el add.
function openAddModal() {
  resetContactForm();
  contactModal.show();
}

// El function di bt7ot data el contact fel form lel edit.
function openEditModal(id) {
  var contact = getContactById(id);

  if (!contact) {
    return;
  }

  resetContactForm();

  editingContactId = id;
  selectedAvatar = contact.avatar || "";

  getElement("fullName").value = contact.name;
  getElement("phoneNumber").value = contact.phone;
  getElement("emailAddress").value = contact.email;
  getElement("address").value = contact.address;
  getElement("notes").value = contact.notes;
  getElement("group").value = contact.group;
  getElement("isFavorite").checked = contact.isFavorite;
  getElement("isEmergency").checked = contact.isEmergency;

  getElement("addContactModalLabel").textContent = "Edit Contact";

  setModalButtons(true);
  updatePhotoPreview(selectedAvatar);

  contactModal.show();
}

// El function di bt2fel el modal w treset el form.
function closeModal() {
  contactModal.hide();
}

// El function di btakhod el data mn el form.
function getFormData() {
  return {
    name: getElement("fullName").value.trim(),
    phone: getElement("phoneNumber").value.trim(),
    email: getElement("emailAddress").value.trim(),
    address: getElement("address").value.trim(),
    notes: getElement("notes").value.trim(),
    group: getElement("group").value || "other",
    avatar: selectedAvatar,
    isFavorite: getElement("isFavorite").checked,
    isEmergency: getElement("isEmergency").checked,
  };
}

// El function di bt7afez el contact ba3d el validation.
function handleFormSubmit(event) {
  var data;
  var saved;

  if (event) {
    event.preventDefault();
  }

  data = getFormData();

  if (!validateName(data.name)) {
    setInputError("fullName", false);
    showMessage("Invalid Name", "Please enter a valid name.", "error");
    return;
  }

  if (!validatePhone(data.phone)) {
    setInputError("phoneNumber", false);
    showMessage("Invalid Phone", "Please enter a valid phone number.", "error");
    return;
  }

  if (!validateEmail(data.email)) {
    setInputError("emailAddress", false);
    showMessage(
      "Invalid Email",
      "Please enter a valid email address.",
      "error",
    );
    return;
  }

  if (checkDuplicatePhone(data.phone, editingContactId)) {
    showMessage(
      "Duplicate Phone",
      "This phone number already exists.",
      "warning",
    );
    return;
  }

  if (editingContactId) {
    saved = updateContact(editingContactId, data);

    if (!saved) {
      return;
    }

    closeModal();
    renderApp();

    showMessage("Updated!", "Contact updated successfully.", "success");
  } else {
    saved = addContact(data);

    if (!saved) {
      return;
    }

    closeModal();
    renderApp();

    showMessage("Added!", "Contact added successfully.", "success");
  }
}

// El function di bt8ayar favorite status.
function toggleFavorite(id) {
  var contact = getContactById(id);
  var oldValue;

  if (!contact) {
    return;
  }

  oldValue = contact.isFavorite;
  contact.isFavorite = !contact.isFavorite;

  if (!saveContacts()) {
    contact.isFavorite = oldValue;
    return;
  }

  renderApp();
}

// El function di bt8ayar emergency status.
function toggleEmergency(id) {
  var contact = getContactById(id);
  var oldValue;

  if (!contact) {
    return;
  }

  oldValue = contact.isEmergency;
  contact.isEmergency = !contact.isEmergency;

  if (!saveContacts()) {
    contact.isEmergency = oldValue;
    return;
  }

  renderApp();
}

// El function di bt2aked el delete abl ma yems7 contact.
function deleteContactHandler(id) {
  var contact = getContactById(id);

  if (!contact) {
    return;
  }

  if (typeof Swal !== "undefined") {
    Swal.fire({
      title: "Delete Contact?",
      text: "Are you sure you want to delete " + contact.name + "?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ef4444",
    }).then(function (result) {
      if (result.isConfirmed) {
        if (deleteContact(id)) {
          renderApp();
          showMessage("Deleted!", "Contact deleted successfully.", "success");
        }
      }
    });
  } else if (confirm("Delete " + contact.name + "?")) {
    if (deleteContact(id)) {
      renderApp();
      showMessage("Deleted!", "Contact deleted successfully.", "success");
    }
  }
}

// El function di btfta7 email lel contact.
function emailContact(email) {
  if (!email) {
    showMessage("No Email", "This contact has no email address.", "warning");
    return;
  }

  window.location.href = "mailto:" + email;
}

// El function di bt3red sora el contact fel modal.
function updatePhotoPreview(photo) {
  var preview = document.querySelector(".contact-photo-preview");

  if (!preview) {
    return;
  }

  if (photo) {
    preview.innerHTML =
      '<img src="' + escapeHTML(photo) + '" alt="Contact Photo">';
  } else {
    preview.innerHTML = '<i class="fas fa-user"></i>';
  }
}

// El function di bt2ra el sora elly el user ekhtarha.
function handlePhotoChange(event) {
  var file = event.target.files[0];
  var reader;

  if (!file) {
    return;
  }

  if (file.type.indexOf("image/") !== 0) {
    showMessage("Invalid Image", "Please choose an image file.", "error");
    event.target.value = "";
    return;
  }

  if (file.size > 1024 * 1024) {
    showMessage(
      "Image Too Large",
      "Please choose an image smaller than 1 MB.",
      "warning",
    );
    event.target.value = "";
    return;
  }

  reader = new FileReader();

  reader.onload = function (loadEvent) {
    selectedAvatar = loadEvent.target.result;
    updatePhotoPreview(selectedAvatar);
  };

  reader.onerror = function () {
    showMessage("Image Error", "Could not read this image.", "error");
    event.target.value = "";
  };

  reader.readAsDataURL(file);
}

// El function di btshof el clicks 3ala contact buttons.
function handleContactClick(event) {
  var target = event.target;
  var button;
  var action;
  var id;

  while (target && target !== this) {
    if (target.getAttribute && target.getAttribute("data-action")) {
      button = target;
      break;
    }

    target = target.parentNode;
  }

  if (!button) {
    return;
  }

  action = button.getAttribute("data-action");
  id = button.getAttribute("data-id");

  if (action === "favorite") {
    toggleFavorite(id);
  } else if (action === "emergency") {
    toggleEmergency(id);
  } else if (action === "edit") {
    openEditModal(id);
  } else if (action === "delete") {
    deleteContactHandler(id);
  } else if (action === "no-email") {
    emailContact("");
  }
}

// El function di btsh8al el events ba3d ma el page tload.
document.addEventListener("DOMContentLoaded", function () {
  var form = getElement("contactForm");
  var addButton = getElement("addContactBtn");
  var saveButton = getElement("saveContactBtn");
  var updateButton = getElement("updateContactBtn");
  var searchInput = getElement("searchInput");
  var photoInput = getElement("photoInput");
  var contactsGrid = getElement("rowData");
  var modalElement = getElement("addContactModal");

  if (
    !form ||
    !addButton ||
    !saveButton ||
    !updateButton ||
    !searchInput ||
    !photoInput ||
    !contactsGrid ||
    !modalElement
  ) {
    console.error("Some required HTML elements were not found.");
    return;
  }

  if (typeof bootstrap === "undefined") {
    console.error("Bootstrap JavaScript is not loaded.");
    return;
  }

  contactModal = new bootstrap.Modal(modalElement);

  loadContacts();
  renderApp();

  // Bnfta7 modal el add.
  addButton.addEventListener("click", function () {
    openAddModal();
  });

  // Bn7afez el contact lama el form yetb3at.
  form.addEventListener("submit", handleFormSubmit);

  saveButton.addEventListener("click", function () {
    handleFormSubmit();
  });

  updateButton.addEventListener("click", function () {
    handleFormSubmit();
  });

  // Bn3mel search kol ma el user ykteb.
  searchInput.addEventListener("input", function () {
    currentSearchQuery = searchInput.value.trim();
    renderContacts(searchContacts(currentSearchQuery));
  });

  // Bncheck el inputs waqt el ketaba.
  getElement("fullName").addEventListener("input", validateNameInput);
  getElement("phoneNumber").addEventListener("input", validatePhoneInput);
  getElement("emailAddress").addEventListener("input", validateEmailInput);

  // Bn7ot el sora elly el user ekhtarha.
  photoInput.addEventListener("change", handlePhotoChange);

  // Bnshof el clicks 3ala buttons el cards.
  contactsGrid.addEventListener("click", handleContactClick);

  // Bnreset el form lama el modal yet2fel.
  modalElement.addEventListener("hidden.bs.modal", function () {
    resetContactForm();
  });
});
