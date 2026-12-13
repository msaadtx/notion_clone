const onboardingForm = document.getElementById('onboardingForm');
const errorMessage = document.getElementById('errorMessage');

// Name of the first workspace depends on what the user picked
const workspaceNames = {
    work: 'Work',
    personal: 'Personal',
    school: 'School'
};

onboardingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const usage = onboardingForm.elements['usage'].value;

    try {
        const response = await fetch('/api/workspaces', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: workspaceNames[usage] })
        });

        if (response.status === 401) {
            window.location.href = 'login.html';
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            errorMessage.textContent = data.message;
            errorMessage.classList.remove('hidden');
            return;
        }

        window.location.href = 'workspace.html';

    } catch (error) {
        errorMessage.textContent = 'Something went wrong. Please try again.';
        errorMessage.classList.remove('hidden');
    }
});
