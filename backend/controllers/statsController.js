import About from "../models/About.js";
import Project from "../models/Project.js";

// Public, read-only snapshot of the numbers shown in the stats strip
// (clients, projects, years of experience). Projects is always counted
// live from the Projects collection so it can never drift out of sync;
// clients/years are stored on the About singleton since there's no
// dedicated "clients" collection to count.
export const getStats = async (req, res) => {
  const [about, projectsCount] = await Promise.all([
    About.findOne().select("clientsCount yearsExperience"),
    Project.countDocuments(),
  ]);

  res.json({
    clients: about?.clientsCount ?? 0,
    projects: projectsCount,
    yearsExperience: about?.yearsExperience ?? 0,
  });
};
