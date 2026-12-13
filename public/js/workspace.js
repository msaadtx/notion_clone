
const workspaceList = document.getElementById('workspaceList');
const createWorkspaceBtn = document.getElementById('createWorkspaceBtn');
const currentWorkspace = document.getElementById('currentWorkspace');
const pageList = document.getElementById('pageList');
const createPageBtn = document.getElementById('createPageBtn');
const pageTitle = document.getElementById('pageTitle');
const pageContent = document.getElementById('pageContent');
const currentPageTitle = document.getElementById('currentPageTitle');
const savePageBtn = document.getElementById('savePageBtn');
const deletePageBtn = document.getElementById('deletePageBtn');
const logoutBtn = document.getElementById('logoutBtn');

let selectedWorkspaceId = null;
let selectedPageId = null;


// Load all workspaces belonging to the logged-in user
const loadWorkspaces = async () => {
    try {
        const response = await fetch('/api/workspaces');
        const data = await response.json();

        if (response.status === 401) {
            window.location.href = 'login.html';
            return;
        }

        if (!response.ok) {
            throw new Error(data.message);
        }

        workspaceList.innerHTML = '';

        // Handle empty workspace list
        if (data.workspaces.length === 0) {
            workspaceList.innerHTML =
                '<p class="text-xs text-gray-500 px-2">No workspaces yet</p>';

            selectedWorkspaceId = null;
            selectedPageId = null;

            currentWorkspace.textContent = 'My Workspace';
            currentPageTitle.textContent = 'New page';
            pageList.innerHTML = '';
            pageTitle.value = '';
            pageContent.value = '';

            return;
        }

        // Display all workspaces
        data.workspaces.forEach((workspace) => {
            const container = document.createElement('div');
            container.className = 'flex items-center gap-1';

            const button = document.createElement('button');
            button.textContent = '▣ ' + workspace.name;
            button.className =
                'flex-1 text-left text-sm text-gray-400 hover:bg-[#303030] rounded-lg px-2 py-2';

            button.addEventListener('click', () => {
                selectWorkspace(workspace);
            });

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '×';
            deleteBtn.className =
                'text-gray-500 hover:text-red-400 px-2 py-1';

            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteWorkspace(workspace._id, workspace.name);
            });

            container.appendChild(button);
            container.appendChild(deleteBtn);

            workspaceList.appendChild(container);
        });

        // Automatically select the first workspace
        selectWorkspace(data.workspaces[0]);

    } catch (error) {
        console.error('Error loading workspaces:', error);
    }
};


// Select a workspace
const selectWorkspace = async (workspace) => {
    selectedWorkspaceId = workspace._id;
    selectedPageId = null;

    currentWorkspace.textContent = workspace.name;
    pageTitle.value = '';
    pageContent.value = '';
    currentPageTitle.textContent = 'New page';

    await loadPages();
};


// Load pages inside the selected workspace
const loadPages = async () => {
    if (!selectedWorkspaceId) return;

    try {
        const response = await fetch(
            `/api/pages/workspace/${selectedWorkspaceId}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        pageList.innerHTML = '';

        if (data.pages.length === 0) {
            pageList.innerHTML =
                '<p class="text-sm text-gray-400 px-2">No pages yet</p>';
            return;
        }

        data.pages.forEach((page) => {
            const button = document.createElement('button');

            button.textContent = '📄 ' + page.title;
            button.className =
                'w-full text-left text-sm text-gray-400 hover:bg-[#303030] rounded-lg px-2 py-2';

            button.addEventListener('click', () => {
                openPage(page._id);
            });

            pageList.appendChild(button);
        });

    } catch (error) {
        console.error('Error loading pages:', error);
    }
};


// Create a new workspace
createWorkspaceBtn.addEventListener('click', async () => {
    const name = prompt('Enter workspace name:');

    if (!name || !name.trim()) return;

    try {
        const response = await fetch('/api/workspaces', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: name.trim() })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        alert('Workspace created successfully!');

        await loadWorkspaces();

    } catch (error) {
        alert('Something went wrong. Please try again.');
    }
});


// Create a new page
createPageBtn.addEventListener('click', async () => {
    if (!selectedWorkspaceId) {
        alert('Create or select a workspace first.');
        return;
    }

    const title = prompt('Enter page title:');

    if (!title || !title.trim()) return;

    try {
        const response = await fetch('/api/pages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: title.trim(),
                content: '',
                workspaceId: selectedWorkspaceId
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        await loadPages();
        await openPage(data.page._id);

    } catch (error) {
        alert('Failed to create page.');
    }
});


// Open an existing page
const openPage = async (id) => {
    try {
        const response = await fetch(`/api/pages/${id}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        selectedPageId = data.page._id;
        pageTitle.value = data.page.title;
        pageContent.value = data.page.content;
        currentPageTitle.textContent = data.page.title;

    } catch (error) {
        alert('Failed to open page.');
    }
};


// Save page changes
savePageBtn.addEventListener('click', async () => {
    if (!selectedPageId) {
        alert('Please create or open a page first.');
        return;
    }

    try {
        const response = await fetch(`/api/pages/${selectedPageId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: pageTitle.value,
                content: pageContent.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        currentPageTitle.textContent = data.page.title;

        await loadPages();

        alert('Page saved successfully!');

    } catch (error) {
        alert('Failed to save page.');
    }
});


// Delete the selected page
deletePageBtn.addEventListener('click', async () => {
    if (!selectedPageId) {
        alert('Please open a page first.');
        return;
    }

    if (!confirm('Are you sure you want to delete this page?')) return;

    try {
        const response = await fetch(`/api/pages/${selectedPageId}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        selectedPageId = null;
        pageTitle.value = '';
        pageContent.value = '';
        currentPageTitle.textContent = 'New page';

        await loadPages();

        alert('Page deleted successfully!');

    } catch (error) {
        alert('Failed to delete page.');
    }
});


// Delete a workspace and all its pages
const deleteWorkspace = async (id, name) => {
    if (!confirm(
        `Delete "${name}" and all its pages? This cannot be undone.`
    )) {
        return;
    }

    try {
        const response = await fetch(`/api/workspaces/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        // Reset editor if the deleted workspace was selected
        if (selectedWorkspaceId === id) {
            selectedWorkspaceId = null;
            selectedPageId = null;

            pageList.innerHTML = '';
            pageTitle.value = '';
            pageContent.value = '';

            currentPageTitle.textContent = 'New page';
            currentWorkspace.textContent = 'My Workspace';
        }

        await loadWorkspaces();

        alert('Workspace deleted successfully!');

    } catch (error) {
        alert('Failed to delete workspace.');
    }
};


// Logout the current user
logoutBtn.addEventListener('click', async () => {
    try {
        const response = await fetch('/api/auth/logout', {
            method: 'POST'
        });

        if (!response.ok) {
            alert('Logout failed. Please try again.');
            return;
        }

        window.location.href = 'login.html';

    } catch (error) {
        alert('Something went wrong during logout.');
    }
});


// Start the application
loadWorkspaces();
