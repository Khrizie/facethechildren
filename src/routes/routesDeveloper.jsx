import { devNavUrl, urlDeveloper } from "../functions/functions-general";
import Donorlist from "../pages/developer/donorlist/Donorlist";
import Employees from "../pages/developer/employees/Employees";
import Roles from "../pages/developer/settings/roles/Roles";
import Users from "../pages/developer/settings/users/Users";

export const routeDeveloper = [
  {
    path: `${devNavUrl}/${urlDeveloper}`,
    element: (
      <>
        <Donorlist />
      </>
    ),
  },
  {
    path: `${devNavUrl}/${urlDeveloper}/Donorlist`,
    element: (
      <>
        <Dashboard />
      </>
    ),
  },
  {
    path: `${devNavUrl}/${urlDeveloper}/employees`,
    element: (
      <>
        <Employees />
      </>
    ),
  },
  {
    path: `${devNavUrl}/${urlDeveloper}/settings/role`,
    element: (
      <>
        <Roles />
      </>
    ),
  },
  {
    path: `${devNavUrl}/${urlDeveloper}/settings/users`,
    element: (
      <>
        <Users />
      </>
    ),
  },
];
