import { LOGIN_PAGE } from '../constants';
import { getActivationStatus, updatePathWithQueryParams } from '../utils/dataUtils';

describe('updatePathWithQueryParams', () => {
  it('should append query params into the path', () => {
    const params = '?course_id=testCourseId';
    const expectedPath = `${LOGIN_PAGE}${params}`;

    Object.defineProperty(window, 'location', {
      value: {
        href: 'http://localhost/',
        search: params,
      },
    });
    const updatedPath = updatePathWithQueryParams(LOGIN_PAGE);

    expect(updatedPath).toEqual(expectedPath);
  });
});

describe('getActivationStatus', () => {
  const setSearch = (search) => {
    Object.defineProperty(window, 'location', {
      value: { href: 'http://localhost/', search },
      configurable: true,
    });
  };

  it('should return the account activation status query param', () => {
    setSearch('?account_activation_status=success&activation_required=1');

    expect(getActivationStatus()).toEqual('success');
  });

  it('should return pending when activation is required', () => {
    setSearch('?activation_required=1&next=%2Fcourses');

    expect(getActivationStatus()).toEqual('pending');
  });

  it('should return nothing without activation query params', () => {
    setSearch('?next=%2Fcourses');

    expect(getActivationStatus()).toBeUndefined();
  });
});
