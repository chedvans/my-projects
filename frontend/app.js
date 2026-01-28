// הגדרת ה-API Base URL
const API_URL = 'http://localhost:3000/api';

// משתנים גלובליים
let allRequests = [];
let locations = [];
let statuses = [];
let priorities = [];
let specialties = [];
let currentRequestId = null;

// פונקציה לטעינת נתונים בסיסיים בטעינת הדף
async function loadInitialData() {
    try {
        showLoading(true);
        
        // טעינת כל הנתונים המשותפים
        await Promise.all([
            loadLocations(),
            loadStatuses(),
            loadPriorities(),
            loadSpecialties(),
            loadRequests()
        ]);
        
        showLoading(false);
    } catch (error) {
        console.error('שגיאה בטעינת נתונים:', error);
        showLoading(false);
        alert('שגיאה בטעינת הנתונים. נא לנסות שוב.');
    }
}

// טעינת מיקומים
async function loadLocations() {
    try {
        const response = await fetch(`${API_URL}/locations`);
        const data = await response.json();
        console.log('Locations response:', data); // בדיקה
        
        // טיפול בשני מבנים אפשריים
        if (Array.isArray(data)) {
            locations = data;
        } else if (data.data && Array.isArray(data.data)) {
            locations = data.data;
        } else {
            console.error('Unexpected locations format:', data);
            locations = [];
        }
        
        populateLocationFilter();
    } catch (error) {
        console.error('Error loading locations:', error);
    }
}

// טעינת סטטוסים
async function loadStatuses() {
    try {
        const response = await fetch(`${API_URL}/statuses`);
        const data = await response.json();
        console.log('Statuses response:', data); // בדיקה
        
        // טיפול בשני מבנים אפשריים
        if (Array.isArray(data)) {
            statuses = data;
        } else if (data.data && Array.isArray(data.data)) {
            statuses = data.data;
        } else {
            console.error('Unexpected statuses format:', data);
            statuses = [];
        }
        
        populateStatusFilter();
    } catch (error) {
        console.error('Error loading statuses:', error);
    }
}

// טעינת עדיפויות
async function loadPriorities() {
    try {
        const response = await fetch(`${API_URL}/priorities`);
        const data = await response.json();
        console.log('Priorities response:', data); // בדיקה
        
        // טיפול בשני מבנים אפשריים
        if (Array.isArray(data)) {
            priorities = data;
        } else if (data.data && Array.isArray(data.data)) {
            priorities = data.data;
        } else {
            console.error('Unexpected priorities format:', data);
            priorities = [];
        }
        
        populatePriorityFilter();
    } catch (error) {
        console.error('Error loading priorities:', error);
    }
}

// טעינת התמחויות
async function loadSpecialties() {
    try {
        const response = await fetch(`${API_URL}/specialties`);
        const data = await response.json();
        console.log('Specialties response:', data); // בדיקה
        
        // טיפול בשני מבנים אפשריים
        if (Array.isArray(data)) {
            specialties = data;
        } else if (data.data && Array.isArray(data.data)) {
            specialties = data.data;
        } else {
            console.error('Unexpected specialties format:', data);
            specialties = [];
        }
    } catch (error) {
        console.error('Error loading specialties:', error);
    }
}

// טעינת בקשות עזרה
async function loadRequests(filters = {}) {
    try {
        showLoading(true);
        
        // בניית query string מהפילטרים - שליחת קודים!
        const queryParams = new URLSearchParams();
        
        if (filters.location) {
            queryParams.append('location.code', filters.location);
        }
        
        if (filters.status) {
            queryParams.append('status.code', filters.status);
        }
        
        if (filters.priority) {
            queryParams.append('priority.code', filters.priority);
        }
        
        const url = `${API_URL}/helpRequests${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
        console.log('Fetching URL:', url); // בדיקה
        
        const response = await fetch(url);
        const data = await response.json();
        
        console.log('Response data:', data); // בדיקה
        
        allRequests = data.data || data;
        displayRequests(allRequests);
        
        showLoading(false);
    } catch (error) {
        console.error('שגיאה בטעינת בקשות:', error);
        showLoading(false);
    }
}

// הצגת בקשות
function displayRequests(requests) {
    const container = document.getElementById('requestsList');
    
    if (!requests || requests.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">לא נמצאו בקשות</p>';
        return;
    }
    
    container.innerHTML = requests.map(request => `
        <div class="request-card" onclick="showRequestDetails('${request._id}')">
            <span class="priority-badge priority-${getPriorityClass(request.priority.code)}">
                ${request.priority.name}
            </span>
            
            <h3>${request.location.name}</h3>
            
            <div class="description">${request.description}</div>
            
            <p><strong>📞 טלפון:</strong> ${request.contactPhone}</p>
            <p><strong>👥 מספר אנשים:</strong> ${request.peopleCount}</p>
            
            <span class="status-badge status-${getStatusClass(request.status.code)}">
                ${request.status.name}
            </span>
        </div>
    `).join('');
}

// פונקציות עזר לקבלת class לפי קוד
function getPriorityClass(code) {
    const classes = {
        1: 'low',
        2: 'medium',
        3: 'high',
        4: 'critical'
    };
    return classes[code] || 'medium';
}

function getStatusClass(code) {
    const classes = {
        1: 'waiting',
        2: 'inprogress',
        3: 'completed'
    };
    return classes[code] || 'waiting';
}

// הצגת פרטי בקשה במודאל
function showRequestDetails(requestId) {
    const request = allRequests.find(r => r._id === requestId);
    if (!request) return;
    
    currentRequestId = requestId;
    
    const detailsHtml = `
        <h2>פרטי בקשת עזרה</h2>
        <p><strong>מיקום:</strong> ${request.location.name}</p>
        <p><strong>תיאור:</strong> ${request.description}</p>
        <p><strong>טלפון ליצירת קשר:</strong> ${request.contactPhone}</p>
        <p><strong>מספר אנשים תקועים:</strong> ${request.peopleCount}</p>
        <p><strong>עדיפות:</strong> <span class="priority-badge priority-${getPriorityClass(request.priority.code)}">${request.priority.name}</span></p>
        <p><strong>סטטוס:</strong> <span class="status-badge status-${getStatusClass(request.status.code)}">${request.status.name}</span></p>
        
        ${request.status.code === 1 ? `
            <button id="volunteerBtn" class="btn btn-primary" onclick="showVolunteerModal()">
                🙋‍♂️ אני מתנדב לבקשה זו
            </button>
        ` : request.status.code === 2 ? `
            <div class="success-message">בקשה זו כבר בטיפול של מתנדב</div>
        ` : `
            <div class="success-message">בקשה זו הסתיימה</div>
        `}
    `;
    
    document.getElementById('requestDetails').innerHTML = detailsHtml;
    document.getElementById('requestModal').style.display = 'block';
}

// הצגת מודאל התנדבות
function showVolunteerModal() {
    document.getElementById('requestModal').style.display = 'none';
    document.getElementById('volunteerModal').style.display = 'block';
    
    // איפוס טופס
    document.getElementById('existingVolunteerForm').reset();
    document.getElementById('newVolunteerForm').style.display = 'none';
    
    // טעינת התמחויות לטופס
    populateSpecialties();
}

// מילוי רשימת התמחויות
function populateSpecialties() {
    const container = document.getElementById('specialtiesList');
    container.innerHTML = specialties.map(spec => `
        <label class="specialty-checkbox">
            <input type="checkbox" id="spec_${spec.code}" value="${spec.code}">
            <span>${spec.name}</span>
        </label>
    `).join('');
}

// מילוי פילטר מיקומים
function populateLocationFilter() {
    const select = document.getElementById('locationFilter');
    select.innerHTML = '<option value="">כל המיקומים</option>' +
        locations.map(loc => `<option value="${loc.code}">${loc.name}</option>`).join('');
}

// מילוי פילטר סטטוסים
function populateStatusFilter() {
    const select = document.getElementById('statusFilter');
    select.innerHTML = '<option value="">כל הסטטוסים</option>' +
        statuses.map(status => `<option value="${status.code}">${status.name}</option>`).join('');
}

// מילוי פילטר עדיפויות
function populatePriorityFilter() {
    const select = document.getElementById('priorityFilter');
    select.innerHTML = '<option value="">כל העדיפויות</option>' +
        priorities.map(priority => `<option value="${priority.code}">${priority.name}</option>`).join('');
}

// הצגת/הסתרת loading
function showLoading(show) {
    document.getElementById('loadingSpinner').style.display = show ? 'block' : 'none';
}

// פונקציה להפעלת הסינונים
function applyFilters() {
    const filters = {
        location: document.getElementById('locationFilter').value,
        status: document.getElementById('statusFilter').value,
        priority: document.getElementById('priorityFilter').value
    };
    loadRequests(filters);
}

// שיוך מתנדב קיים
async function assignExistingVolunteer(event) {
    event.preventDefault();
    
    const personalCode = document.getElementById('personalCode').value;
    
    try {
        const response = await fetch(`${API_URL}/volunteers/assign`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                volunteerCode: personalCode,
                requestId: currentRequestId
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            alert('הצלחה! נרשמת כמתנדב לבקשה זו');
            closeAllModals();
            loadRequests(); // רענון הרשימה
        } else {
            alert(data.message || 'שגיאה בשיוך המתנדב');
        }
    } catch (error) {
        console.error('שגיאה:', error);
        alert('שגיאה בשיוך המתנדב');
    }
}

// רישום מתנדב חדש
async function registerNewVolunteer(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const phone = document.getElementById('phone').value;
    
    // איסוף התמחויות שנבחרו
    const selectedSpecialties = Array.from(document.querySelectorAll('#specialtiesList input:checked'))
        .map(checkbox => parseInt(checkbox.value));
    
    // יצירת קוד אישי אוטומטי
    const personalCode = `VOL${Date.now()}`;
    
    try {
        // שלב 1: יצירת מתנדב חדש
        const volunteerResponse = await fetch(`${API_URL}/volunteers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                firstName,
                lastName,
                phone,
                personalCode,
                specialties: selectedSpecialties
            })
        });
        
        const volunteerData = await volunteerResponse.json();
        
        if (!volunteerResponse.ok) {
            alert(volunteerData.message || 'שגיאה ביצירת מתנדב');
            return;
        }
        
        // הצגת הקוד האישי למשתמש
        alert(`נרשמת בהצלחה!\n\nהקוד האישי שלך: ${personalCode}\n\nשמור קוד זה לשימוש עתידי`);
        
        // שלב 2: שיוך לבקשה
        const assignResponse = await fetch(`${API_URL}/volunteers/assign`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                volunteerCode: personalCode,
                requestId: currentRequestId
            })
        });
        
        const assignData = await assignResponse.json();
        
        if (assignResponse.ok && assignData.success) {
            alert('הצלחה! נרשמת כמתנדב לבקשה זו');
            closeAllModals();
            loadRequests();
        }
        
    } catch (error) {
        console.error('שגיאה:', error);
        alert('שגיאה ביצירת מתנדב');
    }
}

// סגירת כל המודאלים
function closeAllModals() {
    document.getElementById('requestModal').style.display = 'none';
    document.getElementById('volunteerModal').style.display = 'none';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // טעינת נתונים ראשונית
    loadInitialData();
    
    // סינון אוטומטי בשינוי ב-select
    document.getElementById('locationFilter').addEventListener('change', applyFilters);
    document.getElementById('statusFilter').addEventListener('change', applyFilters);
    document.getElementById('priorityFilter').addEventListener('change', applyFilters);
    
    // כפתור איפוס סינון
    document.getElementById('resetBtn').addEventListener('click', () => {
        document.getElementById('locationFilter').value = '';
        document.getElementById('statusFilter').value = '';
        document.getElementById('priorityFilter').value = '';
        loadRequests();
    });
    
    // סגירת מודאלים
    document.querySelector('.close').addEventListener('click', () => {
        document.getElementById('requestModal').style.display = 'none';
    });
    
    document.querySelector('.close-volunteer').addEventListener('click', () => {
        document.getElementById('volunteerModal').style.display = 'none';
    });
    
    // סגירת מודאל בלחיצה מחוץ לתוכן
    window.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
    
    // טופס מתנדב קיים
    document.getElementById('existingVolunteerForm').addEventListener('submit', assignExistingVolunteer);
    
    // כפתור מתנדב חדש
    document.getElementById('newVolunteerBtn').addEventListener('click', () => {
        document.getElementById('newVolunteerForm').style.display = 'block';
    });
    
    // כפתור ביטול רישום חדש
    document.getElementById('cancelNewVolunteer').addEventListener('click', () => {
        document.getElementById('newVolunteerForm').style.display = 'none';
        document.getElementById('registerVolunteerForm').reset();
    });
    
    // טופס רישום מתנדב חדש
    document.getElementById('registerVolunteerForm').addEventListener('submit', registerNewVolunteer);
});