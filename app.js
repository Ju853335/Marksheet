function getGrade(marks) {
    if (marks >= 90) return 'A+';
    else if (marks >= 80) return 'A';
    else if (marks >= 70) return 'B+';
    else if (marks >= 60) return 'B';
    return 'C';
}

function getStatus(marks) {
    return marks >= 33 ? 'Pass' : 'Fail';
}

function calculateGrades() {
    const math = parseInt(document.getElementById('mathMarks').value) || 0;
    const science = parseInt(document.getElementById('scienceMarks').value) || 0;
    const english = parseInt(document.getElementById('englishMarks').value) || 0;

    document.getElementById('mathObt').textContent = math;
    document.getElementById('scienceObt').textContent = science;
    document.getElementById('englishObt').textContent = english;

    document.getElementById('mathGrade').textContent = getGrade(math);
    document.getElementById('scienceGrade').textContent = getGrade(science);
    document.getElementById('englishGrade').textContent = getGrade(english);

    document.getElementById('mathStatus').textContent = getStatus(math);
    document.getElementById('scienceStatus').textContent = getStatus(science);
    document.getElementById('englishStatus').textContent = getStatus(english);

    const total = math + science + english;
    const percentage = ((total / 300) * 100).toFixed(2);

    document.getElementById('totalMarks').textContent = total;
    document.getElementById('percentage').textContent = percentage;

    
    let overallGrade = getGrade(percentage);
    document.getElementById('overallGrade').textContent = overallGrade;

    
    const overallStatus = (math >= 33 && science >= 33 && english >= 33) ? 'Pass' : 'Fail';
    document.getElementById('overallStatus').textContent = overallStatus;

    
    document.getElementById('marksheet').style.display = 'block';
}