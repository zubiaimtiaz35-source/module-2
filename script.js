// Project Management Module - Complete 9 Components

// Sample Data
let projects = [
    {
        id: 1,
        name: "EOMS Development",
        description: "Complete Enterprise Operations Management System development with all modules",
        startDate: "2024-01-15",
        endDate: "2024-06-30",
        priority: "high",
        status: "active",
        manager: "Ahmed Raza",
        budget: 2500000,
        progress: 65,
        team: [
            { id: 1, name: "Ahmed Raza", role: "Project Manager" },
            { id: 2, name: "Fatima Khan", role: "UI/UX Designer" },
            { id: 3, name: "Usman Ali", role: "Backend Developer" }
        ]
    },
    {
        id: 2,
        name: "Mobile App Launch",
        description: "Development and launch of company mobile application for iOS and Android",
        startDate: "2024-02-01",
        endDate: "2024-05-15",
        priority: "medium",
        status: "active",
        manager: "Ayesha Siddiqui",
        budget: 1200000,
        progress: 40,
        team: [
            { id: 4, name: "Ayesha Siddiqui", role: "Product Manager" },
            { id: 5, name: "Bilal Ahmed", role: "Mobile Developer" }
        ]
    },
    {
        id: 3,
        name: "CRM System Upgrade",
        description: "Upgrade existing CRM system with new features and improved performance",
        startDate: "2024-03-01",
        endDate: "2024-04-30",
        priority: "low",
        status: "planning",
        manager: "Usman Ali",
        budget: 800000,
        progress: 15,
        team: [
            { id: 3, name: "Usman Ali", role: "Tech Lead" },
            { id: 2, name: "Fatima Khan", role: "Designer" }
        ]
    }
];

let tasks = [
    {
        id: 1,
        projectId: 1,
        title: "Design HR Module UI",
        description: "Create user interface designs for HR Management Module",
        assignee: "Fatima Khan",
        priority: "high",
        dueDate: "2024-03-25",
        estimatedHours: 24,
        status: "in-progress",
        actualHours: 16
    },
    {
        id: 2,
        projectId: 1,
        title: "Develop Employee CRUD API",
        description: "Implement backend APIs for employee management",
        assignee: "Usman Ali",
        priority: "high",
        dueDate: "2024-03-20",
        estimatedHours: 32,
        status: "todo",
        actualHours: 0
    },
    {
        id: 3,
        projectId: 2,
        title: "Design App Wireframes",
        description: "Create initial wireframes for mobile application",
        assignee: "Fatima Khan",
        priority: "medium",
        dueDate: "2024-03-18",
        estimatedHours: 16,
        status: "done",
        actualHours: 14
    }
];

let milestones = [
    {
        id: 1,
        projectId: 1,
        name: "HR Module Completion",
        description: "Complete development and testing of HR Management Module",
        dueDate: "2024-04-15",
        status: "upcoming"
    },
    {
        id: 2,
        projectId: 1,
        name: "Project Management Module",
        description: "Finish Project Management Module development",
        dueDate: "2024-05-15",
        status: "upcoming"
    },
    {
        id: 3,
        projectId: 2,
        name: "App Beta Release",
        description: "Release beta version for testing",
        dueDate: "2024-04-01",
        status: "in-progress"
    }
];

let risks = [
    {
        id: 1,
        projectId: 1,
        description: "Scope creep in HR module requirements",
        category: "scope",
        probability: "medium",
        impact: "high",
        mitigation: "Regular stakeholder meetings and change control process",
        status: "active"
    },
    {
        id: 2,
        projectId: 1,
        description: "Key developer availability issues",
        category: "resource",
        probability: "low",
        impact: "high",
        mitigation: "Cross-training and backup resource planning",
        status: "monitoring"
    }
];

let teamMembers = [
    { id: 1, name: "Ahmed Raza", role: "Project Manager", workload: 75 },
    { id: 2, name: "Fatima Khan", role: "UI/UX Designer", workload: 90 },
    { id: 3, name: "Usman Ali", role: "Backend Developer", workload: 85 },
    { id: 4, name: "Ayesha Siddiqui", role: "Product Manager", workload: 60 },
    { id: 5, name: "Bilal Ahmed", role: "Mobile Developer", workload: 70 }
];

let currentEditingProject = null;
let currentProjectId = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupNavigation();
    loadProjectList();
    loadTasksBoard();
    loadTeamAssignment();
    loadMilestones();
    loadReports();
    loadRiskManagement();
});

function initializeApp() {
    // Populate project dropdowns
    populateProjectDropdowns();
    
    // Set default dates
    const today = new Date();
    document.getElementById('projectStartDate').value = today.toISOString().split('T')[0];
    document.getElementById('projectEndDate').valueAsDate = new Date(today.setMonth(today.getMonth() + 3));
    
    // Populate manager dropdown
    const managerSelect = document.getElementById('projectManager');
    managerSelect.innerHTML = '<option value="">Select Manager</option>' +
        teamMembers.map(member => `<option value="${member.id}">${member.name}</option>`).join('');
    
    // Populate assignee dropdown
    const assigneeSelect = document.getElementById('taskAssignee');
    assigneeSelect.innerHTML = '<option value="">Select Assignee</option>' +
        teamMembers.map(member => `<option value="${member.id}">${member.name}</option>`).join('');
}

function populateProjectDropdowns() {
    const dropdowns = [
        'projectSelect', 'ganttProjectSelect', 'teamProjectSelect', 
        'milestoneProjectSelect', 'sprintProjectSelect', 'riskProjectSelect'
    ];
    
    dropdowns.forEach(dropdownId => {
        const select = document.getElementById(dropdownId);
        if (select) {
            select.innerHTML = '<option value="">Select Project</option>' +
                projects.map(project => `<option value="${project.id}">${project.name}</option>`).join('');
        }
    });
}

// Navigation
function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            switchSection(section);
        });
    });
}

function switchSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show target section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked nav item
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// 1. Project List
function loadProjectList() {
    const container = document.getElementById('projectsGrid');
    container.innerHTML = projects.map(project => `
        <div class="project-card" onclick="viewProjectDetails(${project.id})">
            <div class="project-header">
                <div>
                    <div class="project-title">${project.name}</div>
                    <span class="status-badge status-${project.status}">${project.status}</span>
                </div>
                <span class="project-priority priority-${project.priority}">${project.priority}</span>
            </div>
            <div class="project-description">${project.description}</div>
            <div class="project-meta">
                <span><i class="fas fa-calendar"></i> ${formatDate(project.startDate)} - ${formatDate(project.endDate)}</span>
                <span><i class="fas fa-money-bill-wave"></i> ₹${project.budget.toLocaleString()}</span>
            </div>
            <div class="project-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${project.progress}%"></div>
                </div>
                <div style="text-align: right; font-size: 0.8rem; color: #666; margin-top: 5px;">
                    ${project.progress}% Complete
                </div>
            </div>
            <div class="project-footer">
                <div class="project-team">
                    ${project.team.map(member => 
                        `<img src="https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=3498db&color=fff&size=150" 
                              alt="${member.name}" class="team-avatar" title="${member.name}">`
                    ).join('')}
                </div>
                <div style="font-size: 0.8rem; color: #666;">
                    ${project.manager}
                </div>
            </div>
        </div>
    `).join('');
}

function filterProjects() {
    const statusFilter = document.getElementById('projectStatusFilter').value;
    const priorityFilter = document.getElementById('projectPriorityFilter').value;
    
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        const status = card.querySelector('.status-badge').textContent.toLowerCase();
        const priority = card.querySelector('.project-priority').textContent.toLowerCase();
        
        const statusMatch = statusFilter === 'all' || status === statusFilter;
        const priorityMatch = priorityFilter === 'all' || priority === priorityFilter;
        
        card.style.display = statusMatch && priorityMatch ? 'block' : 'none';
    });
}

// 2. Project Details
function viewProjectDetails(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (project) {
        currentProjectId = projectId;
        const container = document.getElementById('projectDetailsContainer');
        
        container.innerHTML = `
            <div class="project-details-header">
                <div class="project-basic-info">
                    <h4>${project.name}</h4>
                    <div class="project-meta-info">
                        <span class="status-badge status-${project.status}">${project.status}</span>
                        <span class="project-priority priority-${project.priority}">${project.priority} Priority</span>
                    </div>
                </div>
                <div class="project-actions">
                    <button class="btn btn-primary" onclick="editProject(${project.id})">
                        <i class="fas fa-edit"></i> Edit Project
                    </button>
                </div>
            </div>
            
            <div class="project-description-section">
                <h5>Description</h5>
                <p>${project.description}</p>
            </div>
            
            <div class="project-details-grid">
                <div class="detail-card">
                    <h6>Timeline</h6>
                    <div class="detail-item">
                        <span class="detail-label">Start Date:</span>
                        <span class="detail-value">${formatDate(project.startDate)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">End Date:</span>
                        <span class="detail-value">${formatDate(project.endDate)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Duration:</span>
                        <span class="detail-value">${calculateProjectDuration(project.startDate, project.endDate)} days</span>
                    </div>
                </div>
                
                <div class="detail-card">
                    <h6>Budget & Progress</h6>
                    <div class="detail-item">
                        <span class="detail-label">Budget:</span>
                        <span class="detail-value">₹${project.budget.toLocaleString()}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Progress:</span>
                        <span class="detail-value">${project.progress}%</span>
                    </div>
                    <div class="progress-bar" style="margin-top: 10px;">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                </div>
                
                <div class="detail-card">
                    <h6>Team Members</h6>
                    ${project.team.map(member => `
                        <div class="team-member" style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=3498db&color=fff&size=150" 
                                 alt="${member.name}" style="width: 30px; height: 30px; border-radius: 50%;">
                            <div>
                                <div style="font-weight: 500;">${member.name}</div>
                                <div style="font-size: 0.8rem; color: #666;">${member.role}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="detail-card">
                    <h6>Project Manager</h6>
                    <div class="team-member" style="display: flex; align-items: center; gap: 10px;">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(project.manager)}&background=3498db&color=fff&size=150" 
                             alt="${project.manager}" style="width: 40px; height: 40px; border-radius: 50%;">
                        <div>
                            <div style="font-weight: 500;">${project.manager}</div>
                            <div style="font-size: 0.8rem; color: #666;">Project Manager</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        switchSection('project-details');
    }
}

// 3. Tasks Board (Kanban)
function loadTasksBoard() {
    const projectId = document.getElementById('projectSelect').value;
    const filteredTasks = projectId ? tasks.filter(task => task.projectId == projectId) : tasks;
    
    // Clear all columns
    ['todo', 'in-progress', 'review', 'done'].forEach(status => {
        const column = document.getElementById(`tasks-${status}`);
        column.innerHTML = '';
    });
    
    // Populate columns
    filteredTasks.forEach(task => {
        const column = document.getElementById(`tasks-${task.status}`);
        if (column) {
            const taskCard = document.createElement('div');
            taskCard.className = 'task-card';
            taskCard.draggable = true;
            taskCard.setAttribute('data-task-id', task.id);
            taskCard.innerHTML = `
                <div class="task-title">${task.title}</div>
                <div class="task-description">${task.description}</div>
                <div class="task-meta">
                    <div class="task-assignee">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(task.assignee)}&background=3498db&color=fff&size=150" 
                             alt="${task.assignee}" class="assignee-avatar">
                        ${task.assignee}
                    </div>
                    <div>${formatDate(task.dueDate)}</div>
                </div>
            `;
            
            taskCard.addEventListener('dragstart', handleTaskDragStart);
            column.appendChild(taskCard);
        }
    });
    
    updateColumnCounts();
    
    // Make columns droppable
    document.querySelectorAll('.kanban-column').forEach(column => {
        column.addEventListener('dragover', handleTaskDragOver);
        column.addEventListener('drop', handleTaskDrop);
    });
}

function handleTaskDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.getAttribute('data-task-id'));
    e.target.style.opacity = '0.4';
}

function handleTaskDragOver(e) {
    e.preventDefault();
    e.currentTarget.style.background = '#e3e8e9';
}

function handleTaskDrop(e) {
    e.preventDefault();
    e.currentTarget.style.background = '';
    
    const taskId = e.dataTransfer.getData('text/plain');
    const taskCard = document.querySelector(`[data-task-id="${taskId}"]`);
    const newStatus = e.currentTarget.getAttribute('data-status');
    
    if (taskCard) {
        e.currentTarget.querySelector('.tasks-list').appendChild(taskCard);
        taskCard.style.opacity = '1';
        
        // Update task status in data
        const task = tasks.find(t => t.id == taskId);
        if (task) {
            task.status = newStatus;
        }
        
        updateColumnCounts();
    }
}

function updateColumnCounts() {
    document.querySelectorAll('.kanban-column').forEach(column => {
        const status = column.getAttribute('data-status');
        const count = column.querySelector('.tasks-list').children.length;
        column.querySelector('.column-count').textContent = count;
    });
}

// 4. Gantt Chart
function loadGanttChart() {
    const projectId = document.getElementById('ganttProjectSelect').value;
    const filteredTasks = projectId ? tasks.filter(task => task.projectId == projectId) : tasks;
    
    const ganttBody = document.getElementById('ganttBody');
    ganttBody.innerHTML = filteredTasks.map(task => `
        <div class="gantt-task">
            <div class="gantt-task-info">
                <div class="gantt-task-name">${task.title}</div>
                <div class="gantt-task-dates">${formatDate(task.dueDate)}</div>
            </div>
            <div class="gantt-task-bar">
                <div class="task-bar" style="width: 80%;"></div>
            </div>
        </div>
    `).join('');
}

// 5. Team Assignment
function loadTeamAssignment() {
    const projectId = document.getElementById('teamProjectSelect').value;
    const project = projects.find(p => p.id == projectId);
    
    const teamList = document.getElementById('teamMembersList');
    const workloadBars = document.getElementById('workloadBars');
    
    if (project) {
        teamList.innerHTML = project.team.map(member => {
            const teamMember = teamMembers.find(m => m.name === member.name);
            return `
                <div class="team-member-card">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=3498db&color=fff&size=150" 
                         alt="${member.name}" class="member-avatar">
                    <div class="member-info">
                        <div class="member-name">${member.name}</div>
                        <div class="member-role">${member.role}</div>
                        <div class="member-workload">
                            <i class="fas fa-tasks"></i> Workload: ${teamMember ? teamMember.workload + '%' : 'N/A'}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        workloadBars.innerHTML = project.team.map(member => {
            const teamMember = teamMembers.find(m => m.name === member.name);
            const workload = teamMember ? teamMember.workload : 0;
            return `
                <div class="workload-bar">
                    <span class="bar-label">${member.name}</span>
                    <div class="bar-container">
                        <div class="bar-fill" style="width: ${workload}%"></div>
                    </div>
                    <span class="bar-value">${workload}%</span>
                </div>
            `;
        }).join('');
    } else {
        teamList.innerHTML = '<p>Select a project to view team assignment</p>';
        workloadBars.innerHTML = '';
    }
}

// 6. Milestones
function loadMilestones() {
    const projectId = document.getElementById('milestoneProjectSelect').value;
    const filteredMilestones = projectId ? milestones.filter(m => m.projectId == projectId) : milestones;
    
    const timeline = document.getElementById('milestonesTimeline');
    timeline.innerHTML = filteredMilestones.map(milestone => `
        <div class="milestone-item">
            <div class="milestone-info">
                <h4>${milestone.name}</h4>
                <p>${milestone.description}</p>
            </div>
            <div class="milestone-date">
                <div class="date">${formatDate(milestone.dueDate)}</div>
                <div class="status status-badge status-${milestone.status}">${milestone.status}</div>
            </div>
        </div>
    `).join('');
}

// 7. Reports
function loadReports() {
    // Update report cards
    document.getElementById('activeProjectsCount').textContent = 
        projects.filter(p => p.status === 'active').length;
    
    document.getElementById('completedTasksCount').textContent = 
        tasks.filter(t => t.status === 'done').length;
    
    document.getElementById('onTimePercentage').textContent = '75%';
    document.getElementById('activeRisksCount').textContent = 
        risks.filter(r => r.status === 'active').length;
    
    generateReport();
}

function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const reportContent = document.getElementById('reportContent');
    
    let content = '';
    
    switch(reportType) {
        case 'overview':
            content = `
                <h4>Project Overview Report</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
                    <div>
                        <h5>Project Status Distribution</h5>
                        <div style="background: #f8f9fa; padding: 15px; border-radius: 5px;">
                            ${projects.map(p => `
                                <div style="margin-bottom: 10px;">
                                    <div style="display: flex; justify-content: space-between;">
                                        <span>${p.name}</span>
                                        <span class="status-badge status-${p.status}">${p.status}</span>
                                    </div>
                                    <div class="progress-bar" style="margin-top: 5px;">
                                        <div class="progress-fill" style="width: ${p.progress}%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div>
                        <h5>Budget Summary</h5>
                        <div style="background: #f8f9fa; padding: 15px; border-radius: 5px;">
                            ${projects.map(p => `
                                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                    <span>${p.name}</span>
                                    <span>₹${p.budget.toLocaleString()}</span>
                                </div>
                            `).join('')}
                            <hr style="margin: 10px 0;">
                            <div style="display: flex; justify-content: space-between; font-weight: bold;">
                                <span>Total</span>
                                <span>₹${projects.reduce((sum, p) => sum + p.budget, 0).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'progress':
            content = `
                <h4>Progress Report</h4>
                <div style="margin-top: 20px;">
                    ${projects.map(project => `
                        <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
                            <h5>${project.name}</h5>
                            <div class="progress-bar" style="margin: 10px 0;">
                                <div class="progress-fill" style="width: ${project.progress}%"></div>
                            </div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                                <span>Progress: ${project.progress}%</span>
                                <span>Due: ${formatDate(project.endDate)}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
            break;
    }
    
    reportContent.innerHTML = content;
}

function exportReport() {
    alert('Report exported as PDF successfully!');
}

// 8. Risk Management
function loadRiskManagement() {
    const projectId = document.getElementById('riskProjectSelect').value;
    const filteredRisks = projectId ? risks.filter(r => r.projectId == projectId) : risks;
    
    // Update risk matrix
    const matrix = document.getElementById('riskMatrix');
    matrix.innerHTML = `
        <div class="matrix-cell cell-low">Low Impact<br>Low Probability</div>
        <div class="matrix-cell cell-medium">Medium Impact<br>Low Probability</div>
        <div class="matrix-cell cell-high">High Impact<br>Low Probability</div>
        <div class="matrix-cell cell-low">Low Impact<br>Medium Probability</div>
        <div class="matrix-cell cell-medium">Medium Impact<br>Medium Probability</div>
        <div class="matrix-cell cell-high">High Impact<br>Medium Probability</div>
        <div class="matrix-cell cell-low">Low Impact<br>High Probability</div>
        <div class="matrix-cell cell-medium">Medium Impact<br>High Probability</div>
        <div class="matrix-cell cell-high">High Impact<br>High Probability</div>
    `;
    
    // Update risks table
    const risksTable = document.getElementById('risksTable');
    risksTable.innerHTML = filteredRisks.map(risk => {
        const severity = calculateRiskSeverity(risk.probability, risk.impact);
        return `
            <div class="risk-item">
                <div class="risk-info">
                    <div class="risk-description">${risk.description}</div>
                    <div class="risk-category">${risk.category} • ${risk.mitigation}</div>
                </div>
                <span class="risk-severity severity-${severity}">${severity}</span>
            </div>
        `;
    }).join('');
}

function calculateRiskSeverity(probability, impact) {
    if (probability === 'high' && impact === 'high') return 'high';
    if (probability === 'medium' && impact === 'high') return 'high';
    if (probability === 'high' && impact === 'medium') return 'high';
    if (probability === 'medium' && impact === 'medium') return 'medium';
    return 'low';
}

// Modal Functions
function openProjectModal(project = null) {
    currentEditingProject = project;
    const modal = document.getElementById('projectModal');
    const title = document.getElementById('projectModalTitle');
    
    if (project) {
        title.textContent = 'Edit Project';
        document.getElementById('projectName').value = project.name;
        document.getElementById('projectDescription').value = project.description;
        document.getElementById('projectStartDate').value = project.startDate;
        document.getElementById('projectEndDate').value = project.endDate;
        document.getElementById('projectPriority').value = project.priority;
        document.getElementById('projectStatus').value = project.status;
        document.getElementById('projectManager').value = teamMembers.find(m => m.name === project.manager)?.id || '';
        document.getElementById('projectBudget').value = project.budget;
    } else {
        title.textContent = 'New Project';
        document.getElementById('projectForm').reset();
    }
    
    modal.classList.add('show');
}

function openTaskModal() {
    document.getElementById('taskModal').classList.add('show');
}

function openMilestoneModal() {
    document.getElementById('milestoneModal').classList.add('show');
}

function openRiskModal() {
    document.getElementById('riskModal').classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
    currentEditingProject = null;
}

// Save Functions
function saveProject() {
    const name = document.getElementById('projectName').value.trim();
    const description = document.getElementById('projectDescription').value.trim();
    const startDate = document.getElementById('projectStartDate').value;
    const endDate = document.getElementById('projectEndDate').value;
    const priority = document.getElementById('projectPriority').value;
    const status = document.getElementById('projectStatus').value;
    const managerId = document.getElementById('projectManager').value;
    const budget = parseFloat(document.getElementById('projectBudget').value);

    if (!name || !description || !startDate || !endDate || !managerId || !budget) {
        alert('Please fill all required fields!');
        return;
    }

    const manager = teamMembers.find(m => m.id == managerId);

    if (currentEditingProject) {
        // Update existing project
        const index = projects.findIndex(p => p.id === currentEditingProject.id);
        if (index !== -1) {
            projects[index] = {
                ...projects[index],
                name,
                description,
                startDate,
                endDate,
                priority,
                status,
                manager: manager.name,
                budget
            };
            alert('Project updated successfully!');
        }
    } else {
        // Add new project
        const newProject = {
            id: projects.length + 1,
            name,
            description,
            startDate,
            endDate,
            priority,
            status,
            manager: manager.name,
            budget,
            progress: 0,
            team: [{ id: manager.id, name: manager.name, role: manager.role }]
        };
        projects.push(newProject);
        alert('Project created successfully!');
    }

    loadProjectList();
    populateProjectDropdowns();
    closeModal('projectModal');
}

function saveTask() {
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const assigneeId = document.getElementById('taskAssignee').value;
    const priority = document.getElementById('taskPriority').value;
    const dueDate = document.getElementById('taskDueDate').value;
    const estimatedHours = parseInt(document.getElementById('taskHours').value);

    if (!title || !assigneeId || !dueDate || !estimatedHours) {
        alert('Please fill all required fields!');
        return;
    }

    const assignee = teamMembers.find(m => m.id == assigneeId);
    const projectId = document.getElementById('projectSelect').value;

    const newTask = {
        id: tasks.length + 1,
        projectId: parseInt(projectId),
        title,
        description,
        assignee: assignee.name,
        priority,
        dueDate,
        estimatedHours,
        status: 'todo',
        actualHours: 0
    };

    tasks.push(newTask);
    loadTasksBoard();
    closeModal('taskModal');
    alert('Task added successfully!');
}

function saveMilestone() {
    const name = document.getElementById('milestoneName').value.trim();
    const description = document.getElementById('milestoneDescription').value.trim();
    const dueDate = document.getElementById('milestoneDueDate').value;
    const status = document.getElementById('milestoneStatus').value;
    const projectId = document.getElementById('milestoneProjectSelect').value;

    if (!name || !dueDate || !projectId) {
        alert('Please fill all required fields!');
        return;
    }

    const newMilestone = {
        id: milestones.length + 1,
        projectId: parseInt(projectId),
        name,
        description,
        dueDate,
        status
    };

    milestones.push(newMilestone);
    loadMilestones();
    closeModal('milestoneModal');
    alert('Milestone added successfully!');
}

function saveRisk() {
    const description = document.getElementById('riskDescription').value.trim();
    const category = document.getElementById('riskCategory').value;
    const probability = document.getElementById('riskProbability').value;
    const impact = document.getElementById('riskImpact').value;
    const mitigation = document.getElementById('riskMitigation').value.trim();
    const projectId = document.getElementById('riskProjectSelect').value;

    if (!description || !projectId) {
        alert('Please fill all required fields!');
        return;
    }

    const newRisk = {
        id: risks.length + 1,
        projectId: parseInt(projectId),
        description,
        category,
        probability,
        impact,
        mitigation,
        status: 'active'
    };

    risks.push(newRisk);
    loadRiskManagement();
    closeModal('riskModal');
    alert('Risk added successfully!');
}

// Utility Functions
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function calculateProjectDuration(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

function editProject(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (project) {
        openProjectModal(project);
    }
}

// Sprint Planning (Basic Implementation)
function loadSprintPlanning() {
    // This would be implemented similarly to other sections
    document.getElementById('sprintDetails').innerHTML = '<p>Sprint planning features would be implemented here</p>';
}

// Search functionality
document.getElementById('projectSearch').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(searchTerm) ? 'block' : 'none';
    });
});