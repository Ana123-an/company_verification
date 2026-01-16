import { supabaseAdmin } from '../config/database.js';
import cloudinary from '../config/cloudinary.js';
import createError from 'http-errors';

export const createCompanyProfile = async (req, res, next) => {
  try {
    const {
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      industry,
      founded_date,
      description,
      social_links
    } = req.body;

    const { data: existingProfile } = await supabaseAdmin
      .from('company_profile')
      .select('id')
      .eq('owner_id', req.user.userId)
      .maybeSingle();

    if (existingProfile) {
      throw createError(400, 'Company profile already exists. Use update endpoint.');
    }

    const { data: newProfile, error } = await supabaseAdmin
      .from('company_profile')
      .insert([
        {
          owner_id: req.user.userId,
          company_name,
          address,
          city,
          state,
          country,
          postal_code,
          website: website || null,
          industry,
          founded_date: founded_date || null,
          description: description || null,
          social_links: social_links || null
        }
      ])
      .select()
      .single();

    if (error) {
      throw createError(500, 'Failed to create company profile');
    }

    res.status(201).json({
      success: true,
      message: 'Company profile created successfully',
      data: newProfile
    });
  } catch (error) {
    next(error);
  }
};

export const getCompanyProfile = async (req, res, next) => {
  try {
    const { data: profile, error } = await supabaseAdmin
      .from('company_profile')
      .select('*')
      .eq('owner_id', req.user.userId)
      .maybeSingle();

    if (error) {
      throw createError(500, 'Failed to fetch company profile');
    }

    if (!profile) {
      return res.json({
        success: true,
        data: null,
        message: 'No company profile found'
      });
    }

    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    next(error);
  }
};

export const updateCompanyProfile = async (req, res, next) => {
  try {
    const {
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      industry,
      founded_date,
      description,
      social_links
    } = req.body;

    const updateData = {};
    if (company_name) updateData.company_name = company_name;
    if (address) updateData.address = address;
    if (city) updateData.city = city;
    if (state) updateData.state = state;
    if (country) updateData.country = country;
    if (postal_code) updateData.postal_code = postal_code;
    if (website !== undefined) updateData.website = website;
    if (industry) updateData.industry = industry;
    if (founded_date !== undefined) updateData.founded_date = founded_date;
    if (description !== undefined) updateData.description = description;
    if (social_links !== undefined) updateData.social_links = social_links;

    const { data: updatedProfile, error } = await supabaseAdmin
      .from('company_profile')
      .update(updateData)
      .eq('owner_id', req.user.userId)
      .select()
      .single();

    if (error) {
      throw createError(500, 'Failed to update company profile');
    }

    res.json({
      success: true,
      message: 'Company profile updated successfully',
      data: updatedProfile
    });
  } catch (error) {
    next(error);
  }
};

export const uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      throw createError(400, 'No file uploaded');
    }

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'company_logos',
          transformation: [
            { width: 400, height: 400, crop: 'limit' }
          ]
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      uploadStream.end(req.file.buffer);
    });

    const { error } = await supabaseAdmin
      .from('company_profile')
      .update({ logo_url: result.secure_url })
      .eq('owner_id', req.user.userId);

    if (error) {
      throw createError(500, 'Failed to update logo URL');
    }

    res.json({
      success: true,
      message: 'Logo uploaded successfully',
      data: {
        logo_url: result.secure_url
      }
    });
  } catch (error) {
    next(error);
  }
};

export const uploadBanner = async (req, res, next) => {
  try {
    if (!req.file) {
      throw createError(400, 'No file uploaded');
    }

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'company_banners',
          transformation: [
            { width: 1200, height: 400, crop: 'limit' }
          ]
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      uploadStream.end(req.file.buffer);
    });

    const { error } = await supabaseAdmin
      .from('company_profile')
      .update({ banner_url: result.secure_url })
      .eq('owner_id', req.user.userId);

    if (error) {
      throw createError(500, 'Failed to update banner URL');
    }

    res.json({
      success: true,
      message: 'Banner uploaded successfully',
      data: {
        banner_url: result.secure_url
      }
    });
  } catch (error) {
    next(error);
  }
};
