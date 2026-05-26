// ATS Keywords Database
const atsKeywords = {
  technical: [
    'python', 'javascript', 'java', 'csharp', 'sql', 'react', 'angular', 'vue',
    'nodejs', 'express', 'mongodb', 'postgresql', 'aws', 'docker', 'kubernetes',
    'git', 'agile', 'scrum', 'ci/cd', 'rest api', 'graphql', 'typescript'
  ],
  business: [
    'project management', 'leadership', 'communication', 'problem solving',
    'teamwork', 'collaboration', 'analytical', 'strategic', 'planning'
  ],
  soft_skills: [
    'communication', 'teamwork', 'leadership', 'creativity', 'critical thinking',
    'adaptability', 'problem solving', 'time management', 'attention to detail'
  ]
};

// Format checklist for ATS compatibility
const formatChecklist = {
  'Contact Information': ['email', 'phone', 'address', 'linkedin'],
  'Professional Summary': ['objective', 'summary', 'profile'],
  'Experience': ['company', 'position', 'title', 'role', 'responsible'],
  'Education': ['degree', 'university', 'college', 'school', 'gpa'],
  'Skills': ['skills', 'technical', 'proficiency', 'expertise'],
  'Certifications': ['certification', 'certified', 'license']
};

function analyzeResume(resumeText) {
  const textLower = resumeText.toLowerCase();

  // Calculate ATS Score
  let atsScore = 0;
  let maxScore = 100;

  // 1. Format Check (25 points)
  let formatScore = 0;
  const foundSections = {};
  for (const [section, keywords] of Object.entries(formatChecklist)) {
    const found = keywords.some(kw => textLower.includes(kw));
    if (found) {
      foundSections[section] = true;
      formatScore += (25 / Object.keys(formatChecklist).length);
    }
  }

  // 2. Keyword Analysis (35 points)
  let keywordScore = 0;
  const foundKeywords = [];
  
  for (const [category, keywords] of Object.entries(atsKeywords)) {
    keywords.forEach(keyword => {
      if (textLower.includes(keyword.toLowerCase())) {
        foundKeywords.push(keyword);
        keywordScore += (35 / (Object.values(atsKeywords).flat().length));
      }
    });
  }

  // 3. Readability (15 points)
  let readabilityScore = 15;
  const lines = resumeText.split('\n').filter(l => l.trim());
  if (lines.length < 5) readabilityScore = 5;
  else if (lines.length > 100) readabilityScore = 10;

  // 4. Length Check (15 points)
  let lengthScore = 15;
  const charCount = resumeText.length;
  if (charCount < 500) lengthScore = 5;
  else if (charCount > 3000) lengthScore = 10;

  // 5. Action Verbs (10 points)
  const actionVerbs = [
    'achieved', 'developed', 'implemented', 'designed', 'led', 'managed',
    'improved', 'increased', 'created', 'launched', 'directed', 'produced'
  ];
  let verbScore = 0;
  actionVerbs.forEach(verb => {
    if (textLower.includes(verb)) verbScore += (10 / actionVerbs.length);
  });

  atsScore = Math.min(
    Math.round(formatScore + keywordScore + readabilityScore + lengthScore + verbScore),
    100
  );

  // Missing Keywords
  const allKeywords = Object.values(atsKeywords).flat();
  const missingKeywords = allKeywords.filter(kw => !textLower.includes(kw.toLowerCase()));

  // Recommendations
  const recommendations = generateRecommendations(textLower, foundSections, atsScore);

  return {
    atsScore,
    formatScore: Math.round(formatScore),
    keywordScore: Math.round(keywordScore),
    foundSections,
    foundKeywords: [...new Set(foundKeywords)],
    missingKeywords: missingKeywords.slice(0, 10),
    recommendations,
    details: {
      totalCharacters: resumeText.length,
      totalLines: lines.length,
      hasContactInfo: textLower.includes('email') || textLower.includes('phone'),
      hasEducation: textLower.includes('degree') || textLower.includes('university'),
      hasExperience: textLower.includes('company') || textLower.includes('position'),
      hasSkills: textLower.includes('skills') || textLower.includes('technical')
    }
  };
}

function generateRecommendations(textLower, foundSections, score) {
  const recommendations = [];

  // Format recommendations
  if (!foundSections['Contact Information']) {
    recommendations.push('Add clear contact information (email and phone) at the top');
  }
  if (!foundSections['Professional Summary']) {
    recommendations.push('Add a professional summary or objective section');
  }
  if (!foundSections['Skills']) {
    recommendations.push('Create a dedicated skills section');
  }
  if (!foundSections['Certifications'] && score < 75) {
    recommendations.push('Add any certifications or licenses you have');
  }

  // Content recommendations
  if (!textLower.includes('achieved') && !textLower.includes('developed')) {
    recommendations.push('Use more action verbs like "Achieved", "Developed", "Implemented"');
  }
  if (!textLower.includes('improved') && !textLower.includes('increased')) {
    recommendations.push('Include quantifiable metrics showing impact (e.g., "Increased efficiency by 30%")');
  }

  // Length recommendations
  const charCount = textLower.length;
  if (charCount < 500) {
    recommendations.push('Expand your resume with more details about achievements and responsibilities');
  } else if (charCount > 3000) {
    recommendations.push('Consider shortening your resume - keep it to one page if possible');
  }

  // Keyword recommendations
  if (!textLower.includes('leadership')) {
    recommendations.push('Consider adding leadership skills or achievements');
  }
  if (!textLower.includes('project')) {
    recommendations.push('Highlight key projects you\'ve worked on');
  }

  return recommendations.slice(0, 5); // Return top 5 recommendations
}

module.exports = {
  analyzeResume
};
