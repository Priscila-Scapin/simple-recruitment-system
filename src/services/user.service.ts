import { userRepository } from "../infrastruture/repositories/user.repository";

const recruiterService = {
  getRecruiterByUserId: async (userId: number) => {
    const recruiter = await userRepository.findByUserId(userId);
    return recruiter;
  },
};

export default recruiterService;