# @vcmap/planning

> Part of the [VC Map Project](https://github.com/virtualcitySYSTEMS/map-ui)

This is a plugin connecting to the Virtual City Planner.
It allows to list planning projects, add new ones and edit existing ones.

## Setup

Since the planner provides custom shaders, you must build the GLSL code JS files
first by running `npm run build:shaders` after install.

## Configuration

| property   | type   | description                                            |
| ---------- | ------ | ------------------------------------------------------ |
| serviceUrl | string | The url of the planner backend.                        |
| projectId  | string | The id of the planning project, defined by the backend |
| mapId      | string | The id of the planning map, defined by the backend.    |

# Planning Structure & Schema

## PlanningInstance

A planning is defined as a `PlanningInstance`. A `PlanningInstance`
is a container for all assets of a planning, this includes view points, flights,
and `PlanningObjects` etc. A `PlanningInstance` is stateful, and has the following states:

- `inactive`: The visible assets of the `PlanningInstance` (layers) are not rendered currently.
- `active`: The visible assets of the `PlanningInstance` are rendered on the appropriate maps.
- `loading`: The `PlanningInstance` is transitioning from `inactive` to `active`, _some_ assets
  may be rendered.

The state machine for a `PlanningInstance` can be described as follows: if an `inactive` instance gets
activated, it moves to a `loading` state. Once a `loading` instance successfully loads, it is considered
`active`. If a `loading` or `acitve` instance get deactivated it becomes `inactive`.

An instance has a life cycle. It is `created` by the `createPlanningInstance` function &
destroyed by the `destroy` method. Resources shall be lazy and only created on first activation
and all resources shall be deactivated, removed & destroyed on `destroy`.

## PlanningObject

A `PlanningObject` is an abstract concept for a specific object with a planning,
mostly a 3D model, but also vector & raster layers are considered to
be `PlanningObjects`.

`PlanningObjects` are stateful, they can either be considered `visible` or `hidden`.

An instance has a life cycle. It is `created` by the planning instance using type
specific creation functions & destroyed by the `destroy` method.
Resources shall be lazy and created on first activation
and all resources shall be deactivated, removed & destroyed on destroy.

## PlanningPlugin

The `PlanningPlugin` defines a mechanic to create, manage & edit `PlanningInstance`s. To edit
a `PlanningInstance` there must be an active edit session.

The `PlanningPlugin` is stateful. it has multiple states:

- `anonymous`: there is no logged in user.
- `logged in`: there is a logged in user.
- `editing`: there is a planning instance editor session active.

the state can change from `anonymous` to `logged in` and from `logged in` to
`editing` and back the same way. there is no state change from `editing` to `anonymous` since
logging out during `editing` is prohibited.

the user state is tracked on the `user` ref and the `editing` on the `session` ref.

changing the user state shall `destroy` all planning instances and recreate them. based
on the new user state.

## Session

has a state, it may be `dirty`. there are two types of session:

- a metadata session.
- and a planning instance editor session.

starting a planning instance editor session changes the state of other components
in the application:

- the content tree item of the instance _may_ be disabled.
- the login button may be disabled.

there can only be _one_ planning instance editor session. this session is tracked on
the plugin.

## State Changes

- `PluginInstance` can be activated and deactivated from the content view.
- Selecting an instance in the admin view:
  - deselects the previously selected instance
  - ensure it is active
  - ensure to jump to a defined viewpoint
- Deselecting an instance in the admin view:
  - should recreate the state of the instance at selection.
- Editing an instance:
  - ensure it is active
  - ensure to jump to a defined viewpoint
  - creates the instance editing session, which in turn disables the following functionality
    - the instance may not be disabled
    - the user may not log themselves out.
    - during this session, there is a beforeunload event handler to prevent the user from accidently
      closing the tab or window.
- Editing instance metadata:
  - has no effect on state
