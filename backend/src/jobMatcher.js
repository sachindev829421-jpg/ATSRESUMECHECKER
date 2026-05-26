function matchResumeToJob(resumeText, jobDescription) {
  const resumeLower = resumeText.toLowerCase();
  const jobLower = jobDescription.toLowerCase();

  // Extract job requirements and skills
  const jobKeywords = extractKeywords(jobDescription);
  const resumeKeywords = extractKeywords(resumeText);

  // Calculate match score
  let matchCount = 0;
  const matchedKeywords = [];
  const missingKeywords = [];

  jobKeywords.forEach(keyword => {
    if (resumeLower.includes(keyword.toLowerCase())) {
      matchCount++;
      matchedKeywords.push(keyword);
    } else {
      missingKeywords.push(keyword);
    }
  });

  const matchPercentage = jobKeywords.length > 0 
    ? Math.round((matchCount / jobKeywords.length) * 100)
    : 0;

  // Calculate compatibility level
  let compatibilityLevel = 'Low';
  if (matchPercentage >= 80) compatibilityLevel = 'Excellent';
  else if (matchPercentage >= 60) compatibilityLevel = 'Good';
  else if (matchPercentage >= 40) compatibilityLevel = 'Moderate';

  return {
    matchPercentage,
    compatibilityLevel,
    matchedKeywordsCount: matchCount,
    totalRequiredKeywords: jobKeywords.length,
    matchedKeywords: [...new Set(matchedKeywords)],
    missingKeywords: [...new Set(missingKeywords)],
    recommendations: generateJobMatchRecommendations(matchPercentage, missingKeywords)
  };
}

function extractKeywords(text) {
  // Common technical and business terms to extract
  const commonTerms = [
    'python', 'javascript', 'java', 'sql', 'react', 'angular', 'vue', 'nodejs',
    'aws', 'docker', 'kubernetes', 'git', 'project management', 'agile', 'scrum',
    'leadership', 'communication', 'problem solving', 'teamwork', 'analysis',
    'planning', 'budget', 'sales', 'marketing', 'customer service', 'database',
    'c++', 'c#', 'ruby', 'php', 'rust', 'go', 'typescript', 'html', 'css',
    'api', 'rest', 'graphql', 'mongodb', 'postgresql', 'mysql', 'redis',
    'azure', 'gcp', 'ci/cd', 'jenkins', 'gitlab', 'github', 'devops',
    'machine learning', 'ai', 'data science', 'analytics', 'tableau', 'power bi'
  ];

  const textLower = text.toLowerCase();
  const foundTerms = commonTerms.filter(term => textLower.includes(term));

  // Also extract capitalized words (likely titles, technologies)
  const words = text.split(/\s+/);
  const capitalizedWords = words
    .filter(word => /^[A-Z][a-z]+$/.test(word))
    .map(word => word.toLowerCase())
    .filter(word => word.length > 3);

  return [...new Set([...foundTerms, ...capitalizedWords])];
}

function generateJobMatchRecommendations(matchPercentage, missingKeywords) {
  const recommendations = [];

  if (matchPercentage < 40) {
    recommendations.push('Your resume lacks several key requirements. Consider gaining skills in: ' + missingKeywords.slice(0, 3).join(', '));
  } else if (matchPercentage < 60) {
    recommendations.push('Add more experience or keywords related to: ' + missingKeywords.slice(0, 3).join(', '));
  } else if (matchPercentage < 80) {
    recommendations.push('You\'re a good fit! Consider highlighting: ' + missingKeywords.slice(0, 2).join(', '));
  } else {
    recommendations.push('Your resume matches this job description very well!');
  }

  if (matchPercentage < 100 && missingKeywords.length > 0) {
    recommendations.push('Tailor your resume to include the missing skills or experiences: ' + missingKeywords.slice(0, 5).join(', '));
  }

  return recommendations;
}

module.exports = {
  matchResumeToJob
};
