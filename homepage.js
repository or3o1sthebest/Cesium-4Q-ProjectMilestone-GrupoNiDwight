function saveUsername() {
    let username = document.forms["therapist-form"]["username"].value;
    localStorage.setItem("username", username)
}
function deleteUsername() {
    localStorage.removeItem("username");
}