'use client'

import { useState, useCallback } from 'react'
import { EC2InstanceData } from '@/lib/mock-data'

export interface DashboardState {
  selectedInstance: EC2InstanceData | null
  isDrawerOpen: boolean
  searchTerm: string
  environmentFilter: 'all' | 'production' | 'non-production'
  regionFilter: string
  sortBy: string
  currentPage: number
  itemsPerPage: number
}

export function useDashboardState() {
  const [state, setState] = useState<DashboardState>({
    selectedInstance: null,
    isDrawerOpen: false,
    searchTerm: '',
    environmentFilter: 'all',
    regionFilter: 'all',
    sortBy: 'name',
    currentPage: 1,
    itemsPerPage: 10,
  })

  const setSelectedInstance = useCallback((instance: EC2InstanceData | null) => {
    setState((prev) => ({
      ...prev,
      selectedInstance: instance,
      isDrawerOpen: !!instance,
    }))
  }, [])

  const closeDrawer = useCallback(() => {
    setState((prev) => ({
      ...prev,
      selectedInstance: null,
      isDrawerOpen: false,
    }))
  }, [])

  const setSearchTerm = useCallback((term: string) => {
    setState((prev) => ({
      ...prev,
      searchTerm: term,
      currentPage: 1,
    }))
  }, [])

  const setEnvironmentFilter = useCallback((filter: 'all' | 'production' | 'non-production') => {
    setState((prev) => ({
      ...prev,
      environmentFilter: filter,
      currentPage: 1,
    }))
  }, [])

  const setRegionFilter = useCallback((filter: string) => {
    setState((prev) => ({
      ...prev,
      regionFilter: filter,
      currentPage: 1,
    }))
  }, [])

  const setSortBy = useCallback((sort: string) => {
    setState((prev) => ({
      ...prev,
      sortBy: sort,
    }))
  }, [])

  const setCurrentPage = useCallback((page: number) => {
    setState((prev) => ({
      ...prev,
      currentPage: page,
    }))
  }, [])

  return {
    state,
    setSelectedInstance,
    closeDrawer,
    setSearchTerm,
    setEnvironmentFilter,
    setRegionFilter,
    setSortBy,
    setCurrentPage,
  }
}
