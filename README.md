# ContactHub - Smart Contact Manager

ContactHub is a web-based contact management application designed to help users organize, manage, and access their contacts through a clean and intuitive interface.

## About the Project

ContactHub provides a centralized solution for managing personal contacts. Users can create new contact entries, update existing information, search for specific contacts, and organize important people into dedicated Favorites and Emergency Contacts sections.

The application features a dashboard that provides an overview of contact information and quick access to essential actions.

## Core Features

- **Contact Management:** Add, edit, and delete contact records.
- **Contact Search:** Search for contacts by name, phone number, or email address.
- **Favorites Management:** Mark important contacts for quick access.
- **Emergency Contacts:** Organize critical contacts in a dedicated section.
- **Profile Photos:** Associate photos with individual contact records.
- **Quick Actions:** Initiate phone calls and open email applications directly from contact details.
- **Dashboard Statistics:** Display an overview of total contacts, favorites, and emergency contacts.
- **Persistent Data Storage:** Store contact information using browser Local Storage.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| Bootstrap 5 | Responsive interface components |
| JavaScript | Application logic and interactivity |
| Font Awesome | Interface icons |
| SweetAlert2 | User notifications and confirmation dialogs |
| Local Storage | Client-side data persistence |

## Project Structure

```text
ContactHub/
│
├── index.html
│
├── css/
│   ├── bootstrap.min.css
│   └── style.css
│
├── js/
│   ├── bootstrap.bundle.min.js
│   └── main.js
│
├── images/
│   ├── avatar-3.jpg
│   └── favicon.png
│
└── README.md
```

## Installation and Setup

Follow these steps to run ContactHub locally.

**1. Clone the repository**

```bash
git clone https://github.com/Youssef-Alfawy/ContactHub---Smart-Contact-Manager.git
```

**2. Navigate to the project directory**

```bash
cd ContactHub---Smart-Contact-Manager
```

**3. Launch the application**

Open `index.html` in your preferred web browser.

No backend configuration, database installation, or additional build tools are required.

## Data Storage

ContactHub uses the browser's Local Storage API to maintain contact information.

Data is stored locally in the browser and remains available on the same device and browser. It is not synchronized across different devices or browsers. Clearing the browser's stored site data may permanently remove saved contacts.

## Project Scope

This project is implemented using front-end web technologies. Contact management operations and data persistence are handled on the client side without a connected backend service or remote database.

## Author

**Youssef Walied**

GitHub: [Youssef-Alfawy](https://github.com/Youssef-Alfawy)

---

**ContactHub - Smart Contact Manager**
