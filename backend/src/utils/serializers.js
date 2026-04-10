function serializeJob(jobDoc) {
  return {
    id: jobDoc.jobId,
    title: jobDoc.title,
    location: jobDoc.location,
    wage: jobDoc.wage,
    description: jobDoc.description
  };
}

function serializeApplication(applicationDoc) {
  return {
    id: applicationDoc._id,
    jobId: applicationDoc.jobId,
    name: applicationDoc.name,
    email: applicationDoc.email,
    address: applicationDoc.address,
    qualification: applicationDoc.qualification,
    collageName: applicationDoc.collageName,
    createdAt: applicationDoc.createdAt
  };
}

module.exports = {
  serializeJob,
  serializeApplication
};
