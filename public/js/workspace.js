const userName = document.getElementById('userName');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const workspaceList = document.getElementById('workspaceList');
const workspaceForm = document.getElementById('workspaceForm');
const workspaceName = document.getElementById('workspaceName');
const renameForm = document.getElementById('renameForm');
const renameInput = document.getElementById('renameInput');
const favoriteSection = document.getElementById('favoriteSection');
const favoriteList = document.getElementById('favoriteList');
const pageList = document.getElementById('pageList');
const pageCreateForm = document.getElementById('pageCreateForm');
const newPageTitle = document.getElementById('newPageTitle');
const currentWorkspace = document.getElementById('currentWorkspace');
const currentPageTitle = document.getElementById('currentPageTitle');
const favoriteBtn = document.getElementById('favoriteBtn');
const logoutBtn = document.getElementById('logoutBtn');
const message = document.getElementById('message');
const emptyState = document.getElementById('emptyState');
const pageForm = document.getElementById('pageForm');
const pageTitle = document.getElementById('pageTitle');
const pageContent = document.getElementById('pageContent');
const deletePageBtn = document.getElementById('deletePageBtn');

let selectedWorkspaceId = null;
let selectedPageId = null;
let selectedPageFavorite = false;


const showMessage = (text, isError = false) => {
    message.textContent = text;
    message.className = isError
        ? 'text-sm px-6 py-2 border-b border-[#303030] text-red-400'
        : 'text-sm px-6 py-2 border-b border-[#303030] text-green-400';

    setTimeout(() => message.classList.add('hidden'), 3000);
};

const api = async (url, method = 'GET', body = null) => {
    const options = { method, headers: {} };

    if (body) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (response.status === 401) {
        window.location.href = 'login.html';
        throw new Error('Not logged in');
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
};

const makePageButton = (page) => {
    const button = document.createElement('button');
    button.textContent = '📄 ' + page.title;
    button.className = page._id === selectedPageId
        ? 'w-full text-left text-sm bg-[#303030] rounded-lg px-2 py-2 truncate'
        : 'w-full text-left text-sm text-gray-400 hover:bg-[#303030] rounded-lg px-2 py-2 truncate';

    button.addEventListener('click', () => openPage(page._id));
    return button;
};

const showEditor = (show) => {
    pageForm.classList.toggle('hidden', !show);
    favoriteBtn.classList.toggle('hidden', !show);
    emptyState.classList.toggle('hidden', show);
};

const clearEditor = () => {
    selectedPageId = null;
    pageTitle.value = '';
    pageContent.value = '';
    currentPageTitle.textContent = 'No page selected';
    showEditor(false);
};

const showFavoriteStar = () => {
    favoriteBtn.textContent = selectedPageFavorite ? '★' : '☆';
    favoriteBtn.className = selectedPageFavorite
        ? 'text-yellow-400 text-lg'
        : 'hover:text-yellow-400 text-lg';
};


const loadUser = async () => {
    try {
        const data = await api('/api/auth/me');
        userName.textContent = data.user.name + "'s Notion";
    } catch (error) {
        console.error(error);
    }
};


const loadWorkspaces = async (keepSelected = false) => {
    try {
        const data = await api('/api/workspaces');

        if (data.workspaces.length === 0) {
            if (data.workspaces.length === 0) {
            workspaceList.innerHTML = '<p class="text-sm text-gray-500">No workspaces yet. Create one to get started.</p>';
            currentWorkspace.textContent = 'No workspace selected';
            renameForm.classList.add('hidden');
            clearEditor();
            return;
        }
        }

        workspaceList.innerHTML = '';

        data.workspaces.forEach((workspace) => {
            const row = document.createElement('div');
            row.className = 'flex items-center gap-1';

            const button = document.createElement('button');
            button.textContent = '▣ ' + workspace.name;
            button.className = workspace._id === selectedWorkspaceId
                ? 'flex-1 text-left text-sm bg-[#303030] rounded-lg px-2 py-2 truncate'
                : 'flex-1 text-left text-sm text-gray-400 hover:bg-[#303030] rounded-lg px-2 py-2 truncate';
            button.addEventListener('click', () => selectWorkspace(workspace));

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '×';
            deleteBtn.title = 'Delete workspace';
            deleteBtn.className = 'text-gray-500 hover:text-red-400 px-2 py-1';
            deleteBtn.addEventListener('click', () => deleteWorkspace(workspace));

            row.appendChild(button);
            row.appendChild(deleteBtn);
            workspaceList.appendChild(row);
        });

        const current = data.workspaces.find((w) => w._id === selectedWorkspaceId);

        if (keepSelected && current) {
            currentWorkspace.textContent = current.name;
            renameInput.value = current.name;
        } else {
            await selectWorkspace(current || data.workspaces[0]);
        }

    } catch (error) {
        showMessage(error.message, true);
    }
};

const selectWorkspace = async (workspace) => {
    selectedWorkspaceId = workspace._id;
    searchInput.value = '';

    currentWorkspace.textContent = workspace.name;
    renameInput.value = workspace.name;
    renameForm.classList.remove('hidden');

    clearEditor();
    await loadWorkspaces(true);   
    await loadPages();
};


const loadPages = async () => {
    if (!selectedWorkspaceId) return;

    try {
        const search = searchInput.value.trim();
        const url = `/api/pages/workspace/${selectedWorkspaceId}` +
            (search ? `?search=${encodeURIComponent(search)}` : '');

        const data = await api(url);

        pageList.innerHTML = '';
        favoriteList.innerHTML = '';

        if (data.pages.length === 0) {
            pageList.innerHTML = search
                ? '<p class="text-sm text-gray-500 px-2">No pages match your search</p>'
                : '<p class="text-sm text-gray-500 px-2">No pages yet</p>';
        }

        let favoriteCount = 0;

        data.pages.forEach((page) => {
            pageList.appendChild(makePageButton(page));

            if (page.favorite) {
                favoriteList.appendChild(makePageButton(page));
                favoriteCount++;
            }
        });

        favoriteSection.classList.toggle('hidden', favoriteCount === 0);

    } catch (error) {
        showMessage(error.message, true);
    }
};

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loadPages();
});

searchInput.addEventListener('input', () => {
    if (searchInput.value === '') loadPages();
});


workspaceForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    try {
        const data = await api('/api/workspaces', 'POST', {
            name: workspaceName.value
        });

        workspaceName.value = '';
        selectedWorkspaceId = data.workspace._id;   
        await loadWorkspaces();
        showMessage('Workspace created');

    } catch (error) {
        showMessage(error.message, true);
    }
});


renameForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    try {
        await api(`/api/workspaces/${selectedWorkspaceId}`, 'PATCH', {
            name: renameInput.value
        });

        await loadWorkspaces(true);
        showMessage('Workspace renamed');

    } catch (error) {
        showMessage(error.message, true);
    }
});


const deleteWorkspace = async (workspace) => {
    if (!confirm(`Delete "${workspace.name}" and all its pages? This cannot be undone.`)) {
        return;
    }

    try {
        await api(`/api/workspaces/${workspace._id}`, 'DELETE');

        if (selectedWorkspaceId === workspace._id) {
            selectedWorkspaceId = null;   
        }

        await loadWorkspaces();
        showMessage('Workspace deleted');

    } catch (error) {
        showMessage(error.message, true);
    }
};


pageCreateForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    try {
        const data = await api('/api/pages', 'POST', {
            title: newPageTitle.value,
            content: '',
            workspaceId: selectedWorkspaceId
        });

        newPageTitle.value = '';
        searchInput.value = '';
        await openPage(data.page._id);

    } catch (error) {
        showMessage(error.message, true);
    }
});


const openPage = async (id) => {
    try {
        const data = await api(`/api/pages/${id}`);

        selectedPageId = data.page._id;
        selectedPageFavorite = data.page.favorite;

        pageTitle.value = data.page.title;
        pageContent.value = data.page.content;
        currentPageTitle.textContent = data.page.title;

        showEditor(true);
        showFavoriteStar();
        await loadPages();   

    } catch (error) {
        showMessage(error.message, true);
    }
};


pageForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    try {
        const data = await api(`/api/pages/${selectedPageId}`, 'PATCH', {
            title: pageTitle.value,
            content: pageContent.value
        });

        currentPageTitle.textContent = data.page.title;
        pageTitle.value = data.page.title;

        await loadPages();
        showMessage('Page saved');

    } catch (error) {
        showMessage(error.message, true);
    }
});


favoriteBtn.addEventListener('click', async () => {
    try {
        const data = await api(`/api/pages/${selectedPageId}`, 'PATCH', {
            favorite: !selectedPageFavorite
        });

        selectedPageFavorite = data.page.favorite;
        showFavoriteStar();
        await loadPages();

    } catch (error) {
        showMessage(error.message, true);
    }
});


deletePageBtn.addEventListener('click', async () => {
    if (!confirm('Are you sure you want to delete this page?')) return;

    try {
        await api(`/api/pages/${selectedPageId}`, 'DELETE');

        clearEditor();
        await loadPages();
        showMessage('Page deleted');

    } catch (error) {
        showMessage(error.message, true);
    }
});


logoutBtn.addEventListener('click', async () => {
    try {
        await api('/api/auth/logout', 'POST');
        window.location.href = 'login.html';
    } catch (error) {
        showMessage('Logout failed. Please try again.', true);
    }
});


clearEditor();
loadUser();
loadWorkspaces();
